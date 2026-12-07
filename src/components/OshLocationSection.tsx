import {useCallback, useEffect, useState, type FormEvent} from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {Check, Clock, Edit3, MapPin, MessageCircle, Phone, RotateCcw} from 'lucide-react';
import type {Language, OshLandmarkResult} from '../types';
import {UI_COPY} from '../i18n/translations';
import {
  DEFAULT_OSH_PHONE,
  normalizeKyrgyzPhone,
  toTelHref,
  toWhatsAppDigits,
} from '../utils/oshTime';

interface OshLocationSectionProps {
  lang: Language;
  studioPhone: string;
  onUpdatePhone: (nextPhone: string) => void;
  onResetPhone: () => void;
}

const OSH_FALLBACK_CENTER = {lat: 40.514, lng: 72.816};

interface MapInnerProps {
  lang: Language;
  studioPhone: string;
}

function OshMapCanvas({lang, studioPhone}: MapInnerProps) {
  const copy = UI_COPY[lang];
  const locCopy = copy.locationSection;

  const map = useMap();
  const placesLib = useMapsLibrary('places');

  const [studioCenter, setStudioCenter] = useState<{lat: number; lng: number}>(
    OSH_FALLBACK_CENTER
  );
  const [landmarks, setLandmarks] = useState<OshLandmarkResult[]>([]);
  const [selectedPinId, setSelectedPinId] = useState<string>('studio');
  const [isLoadingPlaces, setIsLoadingPlaces] = useState<boolean>(false);
  const [placesError, setPlacesError] = useState<boolean>(false);

  const [studioMarkerRef, studioMarker] = useAdvancedMarkerRef();
  const [activeInfoOpen, setActiveInfoOpen] = useState<boolean>(true);
  const [activeLandmark, setActiveLandmark] = useState<OshLandmarkResult | null>(null);
  const [landmarkMarkerRef, landmarkMarker] = useAdvancedMarkerRef();

  // Ground Osh coordinates and nearby landmarks using Google Places API (New)
  useEffect(() => {
    if (!placesLib) return;
    let cancelled = false;

    const loadOshPlaces = async () => {
      setIsLoadingPlaces(true);
      setPlacesError(false);

      try {
        const queries = [
          {query: 'Kurmanjan Datka Street, Osh, Kyrgyzstan', isStudioArea: true},
          {query: 'Sulaiman-Too Sacred Mountain, Osh, Kyrgyzstan', isStudioArea: false},
          {query: 'Alisher Navoi Park, Osh, Kyrgyzstan', isStudioArea: false},
        ];

        const collected: OshLandmarkResult[] = [];

        for (const item of queries) {
          const {places} = await placesLib.Place.searchByText({
            textQuery: item.query,
            fields: ['id', 'displayName', 'formattedAddress', 'location'],
            region: 'KG',
            maxResultCount: 1,
          });

          const match = places?.[0];
          if (match?.location) {
            const coords = {
              lat: match.location.lat(),
              lng: match.location.lng(),
            };
            if (item.isStudioArea && !cancelled) {
              setStudioCenter(coords);
            } else if (!item.isStudioArea) {
              collected.push({
                id: match.id || item.query,
                name: match.displayName || item.query,
                address: match.formattedAddress || 'Osh, Kyrgyzstan',
                location: coords,
                kind: 'landmark',
              });
            }
          }
        }

        if (!cancelled) {
          setLandmarks(collected);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429') ||
          msg.toLowerCase().includes('quota')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (!cancelled) {
          setPlacesError(true);
        }
      } finally {
        if (!cancelled) {
          setIsLoadingPlaces(false);
        }
      }
    };

    loadOshPlaces();
    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  const handleFocusStudio = useCallback(() => {
    setSelectedPinId('studio');
    setActiveLandmark(null);
    setActiveInfoOpen(true);
    if (map) {
      map.panTo(studioCenter);
      map.setZoom(15);
    }
  }, [map, studioCenter]);

  const handleFocusLandmark = useCallback(
    (landmark: OshLandmarkResult) => {
      setSelectedPinId(landmark.id);
      setActiveInfoOpen(false);
      setActiveLandmark(landmark);
      if (map) {
        map.panTo(landmark.location);
        map.setZoom(15);
      }
    },
    [map]
  );

  return (
    <div className="space-y-3">
      {/* Interactive Osh Landmark Selector Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-[#555A56] mr-1">{locCopy.landmarksLabel}</span>
        <button
          type="button"
          onClick={handleFocusStudio}
          className={`px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-md border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
            selectedPinId === 'studio'
              ? 'bg-[#1D4E6E] border-[#1D4E6E] text-white'
              : 'bg-white border-[#D4D7D0] text-[#181B19] hover:border-[#1D4E6E]'
          }`}
        >
          {locCopy.centerStudioBtn}
        </button>

        {landmarks.map((lm) => (
          <button
            key={lm.id}
            type="button"
            onClick={() => handleFocusLandmark(lm)}
            className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
              selectedPinId === lm.id
                ? 'bg-[#1D4E6E] border-[#1D4E6E] text-white'
                : 'bg-white border-[#D4D7D0] text-[#181B19] hover:border-[#1D4E6E]'
            }`}
          >
            {lm.name}
          </button>
        ))}

        {isLoadingPlaces && (
          <span className="text-xs text-[#555A56]">{locCopy.placesLoading}</span>
        )}
        {placesError && !isLoadingPlaces && (
          <span className="text-xs text-[#555A56]">{locCopy.placesError}</span>
        )}
      </div>

      {/* Explicit sized container for Google Map (CF2) */}
      <div className="w-full h-[380px] sm:h-[440px] rounded-lg overflow-hidden border border-[#E2E4DF]">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={OSH_FALLBACK_CENTER}
          defaultZoom={14}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{width: '100%', height: '100%'}}
        >
          <AdvancedMarker
            ref={studioMarkerRef}
            position={studioCenter}
            title={locCopy.studioMarkerTitle}
            onClick={() => {
              setActiveLandmark(null);
              setActiveInfoOpen(true);
              setSelectedPinId('studio');
            }}
          >
            <Pin background="#1D4E6E" borderColor="#123247" glyphColor="#FFFFFF" scale={1.15} />
          </AdvancedMarker>

          {activeInfoOpen && studioMarker && (
            <InfoWindow
              anchor={studioMarker}
              maxWidth={260}
              onCloseClick={() => setActiveInfoOpen(false)}
            >
              <div className="p-1 text-[#181B19]">
                <p className="font-semibold text-sm">{locCopy.studioMarkerTitle}</p>
                <p className="text-xs text-[#555A56] mt-1">{locCopy.studioMarkerSubtitle}</p>
                <p className="text-xs font-mono-tabular text-[#1D4E6E] mt-1.5">{studioPhone}</p>
              </div>
            </InfoWindow>
          )}

          {landmarks.map((lm) => (
            <AdvancedMarker
              key={lm.id}
              ref={activeLandmark?.id === lm.id ? landmarkMarkerRef : undefined}
              position={lm.location}
              title={lm.name}
              onClick={() => handleFocusLandmark(lm)}
            >
              <Pin background="#555A56" borderColor="#181B19" glyphColor="#FFFFFF" scale={0.95} />
            </AdvancedMarker>
          ))}

          {activeLandmark && landmarkMarker && (
            <InfoWindow
              anchor={landmarkMarker}
              maxWidth={240}
              onCloseClick={() => setActiveLandmark(null)}
            >
              <div className="p-1 text-[#181B19]">
                <p className="font-semibold text-sm">{activeLandmark.name}</p>
                <p className="text-xs text-[#555A56] mt-1">{activeLandmark.address}</p>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>
    </div>
  );
}

export function OshLocationSection({
  lang,
  studioPhone,
  onUpdatePhone,
  onResetPhone,
}: OshLocationSectionProps) {
  const copy = UI_COPY[lang];
  const locCopy = copy.locationSection;
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const [isEditingPhone, setIsEditingPhone] = useState(false);
  const [phoneInput, setPhoneInput] = useState(studioPhone);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [phoneSavedNotice, setPhoneSavedNotice] = useState(false);

  useEffect(() => {
    setPhoneInput(studioPhone);
  }, [studioPhone]);

  const handleSavePhone = (e: FormEvent) => {
    e.preventDefault();
    setPhoneError(null);

    const normalized = normalizeKyrgyzPhone(phoneInput);
    if (!normalized) {
      setPhoneError(locCopy.phoneError);
      return;
    }

    onUpdatePhone(normalized);
    setIsEditingPhone(false);
    setPhoneSavedNotice(true);
    window.setTimeout(() => setPhoneSavedNotice(false), 4000);
  };

  const whatsappDirectUrl = `https://wa.me/${toWhatsAppDigits(studioPhone)}?text=${encodeURIComponent(
    lang === 'ky'
      ? 'Саламатсызбы! Ош шаарындагы «Боёк» арт-терапия студиясы боюнча суроом бар эле.'
      : lang === 'ru'
        ? 'Здравствуйте! Хочу узнать о сессиях в арт-студии «Боёк» в г. Ош.'
        : 'Hello! I have a question about art therapy sessions at Boyok Studio in Osh.'
  )}`;

  return (
    <section id="location" className="py-16 sm:py-24 border-t border-[#E2E4DF] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-wide text-[#1D4E6E] mb-2">
            {locCopy.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#181B19] text-balance">
            {locCopy.title}
          </h2>
          <p className="mt-3 text-base text-[#555A56] leading-relaxed max-w-[62ch]">
            {locCopy.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details + Editable Kyrgyzstan Phone + WhatsApp (+996) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-[#F6F6F3] border border-[#E2E4DF] rounded-lg space-y-6">
              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#1D4E6E] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-semibold text-[#555A56]">{locCopy.addressTitle}</h3>
                  <p className="mt-1 text-sm font-medium text-[#181B19]">{locCopy.addressText}</p>
                </div>
              </div>

              {/* Hours (UTC+6) */}
              <div className="pt-5 border-t border-[#E2E4DF] flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#1D4E6E] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-semibold text-[#555A56]">{locCopy.hoursTitle}</h3>
                  <p className="mt-1 text-sm font-medium text-[#181B19] tabular-nums">
                    {locCopy.hoursText}
                  </p>
                </div>
              </div>

              {/* Editable Kyrgyzstan Phone Number (+996) */}
              <div className="pt-5 border-t border-[#E2E4DF]">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#1D4E6E] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-xs font-semibold text-[#555A56]">
                        {locCopy.phoneTitle}
                      </h3>
                      {!isEditingPhone && (
                        <a
                          href={toTelHref(studioPhone)}
                          className="mt-1 inline-block font-mono-tabular text-base font-semibold text-[#181B19] hover:text-[#1D4E6E] transition-colors"
                        >
                          {studioPhone}
                        </a>
                      )}
                    </div>
                  </div>

                  {!isEditingPhone && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditingPhone(true);
                        setPhoneError(null);
                      }}
                      className="px-3 py-1.5 min-h-[36px] text-xs font-semibold text-[#1D4E6E] bg-white border border-[#D4D7D0] hover:border-[#1D4E6E] rounded-md inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>{locCopy.editPhoneBtn}</span>
                    </button>
                  )}
                </div>

                {isEditingPhone && (
                  <form onSubmit={handleSavePhone} className="mt-3 space-y-3" noValidate>
                    <input
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="+996 555 24 08 90"
                      aria-label={locCopy.phoneTitle}
                      className="w-full min-h-[42px] px-3 py-2 bg-white border border-[#1D4E6E] rounded-md text-sm font-mono-tabular text-[#181B19] focus:outline-none"
                    />
                    {phoneError && (
                      <p role="alert" className="text-xs font-medium text-[#9B2226]">
                        {phoneError}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="submit"
                        className="px-3.5 py-2 min-h-[38px] bg-[#1D4E6E] hover:bg-[#163D57] text-white text-xs font-semibold rounded-md inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>{locCopy.savePhoneBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsEditingPhone(false);
                          setPhoneInput(studioPhone);
                          setPhoneError(null);
                        }}
                        className="px-3.5 py-2 min-h-[38px] bg-white border border-[#D4D7D0] text-[#181B19] text-xs font-medium rounded-md cursor-pointer"
                      >
                        {locCopy.cancelBtn}
                      </button>
                      {studioPhone !== DEFAULT_OSH_PHONE && (
                        <button
                          type="button"
                          onClick={() => {
                            onResetPhone();
                            setIsEditingPhone(false);
                            setPhoneError(null);
                          }}
                          className="px-3 py-2 min-h-[38px] text-xs font-medium text-[#555A56] hover:text-[#181B19] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{locCopy.resetPhoneBtn}</span>
                        </button>
                      )}
                    </div>
                  </form>
                )}

                {phoneSavedNotice && (
                  <p className="mt-2.5 text-xs font-medium text-[#2D6A4F]">
                    {locCopy.phoneSavedHint}
                  </p>
                )}
              </div>

              {/* WhatsApp (+996) Primary Direct Contact */}
              <div className="pt-5 border-t border-[#E2E4DF]">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-4 py-3 min-h-[44px] bg-[#1D4E6E] hover:bg-[#163D57] text-white text-sm font-semibold rounded-md flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{locCopy.whatsappBtn}</span>
                  <span className="font-mono-tabular text-xs text-white/85">
                    ({studioPhone})
                  </span>
                </a>
                <p className="mt-2 text-xs text-[#555A56] text-center">{locCopy.whatsappSub}</p>
              </div>
            </div>
          </div>

          {/* Google Maps Centered on Osh */}
          <div className="lg:col-span-7">
            {mapsApiKey ? (
              <APIProvider apiKey={mapsApiKey} region="KG" language="ky" libraries={['places', 'marker']}>
                <OshMapCanvas lang={lang} studioPhone={studioPhone} />
              </APIProvider>
            ) : (
              <div className="w-full h-[380px] sm:h-[440px] rounded-lg border border-[#E2E4DF] bg-[#F6F6F3] flex flex-col items-center justify-center p-8 text-center">
                <MapPin className="w-8 h-8 text-[#1D4E6E] mb-3" />
                <h3 className="font-display text-xl font-semibold text-[#181B19]">
                  {locCopy.mapFallbackTitle}
                </h3>
                <p className="mt-2 text-sm text-[#555A56] max-w-md">{locCopy.mapFallbackDesc}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
