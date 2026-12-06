import React from 'react';
import {
  Check,
  Clock,
  Coins,
  Gift,
  Lock,
  PackageCheck,
  Send,
  TrainFront,
  X,
} from 'lucide-react';
import { CATALOG_BY_ID } from '../data/catalog';
import {
  TRAIN_COOLDOWN_MS,
  TRAIN_STAY_DURATION_MS,
  TRAIN_UNLOCK_LEVEL,
} from '../data/museumAndTrain';
import { formatDurationMs } from '../engine/gameLogic';
import { getItemName, getItemProduceName, Language } from '../i18n/translations';
import { GameState } from '../types/game';

interface TrainStationModalProps {
  gameState: GameState;
  lang?: Language;
  onClose: () => void;
  onLoadCrate: (crateId: string) => void;
  onDispatchEarly: () => void;
}

export const TrainStationModal: React.FC<TrainStationModalProps> = ({
  gameState,
  lang = 'de',
  onClose,
  onLoadCrate,
  onDispatchEarly,
}) => {
  const train = gameState.trainStation;
  const unlocked = gameState.level >= TRAIN_UNLOCK_LEVEL;
  const active = Boolean(train?.active);
  const crates = train?.crates || [];
  const loadedCount = crates.filter((c) => c.loaded).length;
  const allLoaded = crates.length > 0 && loadedCount === crates.length;

  const stayPct = active
    ? Math.max(0, Math.min(100, Math.round(((train?.remainingMs || 0) / TRAIN_STAY_DURATION_MS) * 100)))
    : 0;
  const cooldownPct = !active
    ? Math.max(
        0,
        Math.min(
          100,
          Math.round(((TRAIN_COOLDOWN_MS - (train?.cooldownMs || 0)) / TRAIN_COOLDOWN_MS) * 100)
        )
      )
    : 100;

  const estBonusCoins = Math.round(320 + gameState.level * 18);
  const estBonusXp = Math.round(160 + gameState.level * 8);
  const nextCompletedNum = (train?.totalTrainsCompleted || 0) + 1;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/55 p-4">
      <div className="w-full max-w-4xl max-h-[88vh] flex flex-col bg-[#faf6ee] border-2 border-[#4a321f] rounded-2xl shadow-2xl overflow-hidden text-[#2b2118]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#4a321f] text-[#faf6ee]">
          <div className="flex items-center gap-3">
            <TrainFront className="w-6 h-6 text-amber-300 shrink-0" />
            <div>
              <h2 className="font-display text-xl font-bold">
                {lang === 'en'
                  ? 'Village Railway & Freight Export'
                  : 'Dorf-Bahnhof & Güterzug-Export'}
              </h2>
              <p className="text-xs text-amber-200/90 mt-0.5 font-mono-num">
                {lang === 'en'
                  ? `Shipments completed: ${train?.totalTrainsCompleted || 0} · Crates loaded: ${train?.totalCratesShipped || 0}`
                  : `Abgefertigte Züge: ${train?.totalTrainsCompleted || 0} · Verladene Kisten: ${train?.totalCratesShipped || 0}`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label={lang === 'en' ? 'Close station' : 'Bahnhof schließen'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {!unlocked ? (
            <div className="p-6 rounded-xl bg-amber-50 border-2 border-amber-300 text-center space-y-2">
              <Lock className="w-8 h-8 text-amber-700 mx-auto" />
              <h3 className="font-display font-bold text-base text-amber-950">
                {lang === 'en'
                  ? `Freight Rail Unlocks at Farm Level ${TRAIN_UNLOCK_LEVEL}`
                  : `Güterverkehr öffnet ab Hof-Level ${TRAIN_UNLOCK_LEVEL}`}
              </h3>
              <p className="text-xs text-[#5c4632] max-w-md mx-auto leading-relaxed">
                {lang === 'en'
                  ? `You are currently Level ${gameState.level}. Reach Level ${TRAIN_UNLOCK_LEVEL} to load export freight trains with farm produce for high Coin bonuses and exclusive railway decor.`
                  : `Du bist aktuell auf Hof-Level ${gameState.level}. Ab Level ${TRAIN_UNLOCK_LEVEL} hält regelmäßig der Dampf-Güterzug am südlichen Dorf-Bahnhof und zahlt hohe Export-Prämien.`}
              </p>
            </div>
          ) : (
            <>
              {/* Live Train Signal Banner */}
              <div
                className={`p-4 rounded-xl border-2 space-y-3 ${
                  active
                    ? 'bg-emerald-50/80 border-emerald-400'
                    : 'bg-[#f3ecde] border-[#d6c7ae]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-3.5 h-3.5 rounded-full shrink-0 ${
                        active ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'
                      }`}
                    />
                    <div>
                      <div className="font-display font-bold text-base">
                        {active
                          ? lang === 'en'
                            ? `Freight Train #${train?.trainNumber || 1} is at the Platform!`
                            : `Güterzug Nr. ${train?.trainNumber || 1} steht am Bahnsteig!`
                          : lang === 'en'
                          ? 'Track Clear — Next Freight Train En Route'
                          : 'Gleis frei — Nächster Güterzug auf dem Weg'}
                      </div>
                      <div className="text-xs text-[#5c4632] font-mono-num flex items-center gap-1.5 mt-0.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>
                          {active
                            ? lang === 'en'
                              ? `Departs in ${formatDurationMs(train?.remainingMs || 0)} · Loaded ${loadedCount}/${crates.length}`
                              : `Abfahrt in ${formatDurationMs(train?.remainingMs || 0)} · Verladen ${loadedCount}/${crates.length}`
                            : lang === 'en'
                            ? `Arriving in ${formatDurationMs(train?.cooldownMs || 0)}`
                            : `Ankunft in ${formatDurationMs(train?.cooldownMs || 0)}`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {active && (
                    <button
                      onClick={onDispatchEarly}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                        allLoaded
                          ? 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs'
                          : 'bg-[#efe6d5] hover:bg-[#e2d3ba] text-[#2b2118] border border-[#cbb799]'
                      }`}
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>
                        {allLoaded
                          ? lang === 'en'
                            ? 'Send Train Now!'
                            : 'Zug sofort abfahren lassen!'
                          : lang === 'en'
                          ? 'Dispatch Train Early'
                          : 'Zug vorzeitig abfahren lassen'}
                      </span>
                    </button>
                  )}
                </div>

                <div className="w-full h-2.5 rounded-full bg-black/10 overflow-hidden">
                  <div
                    className={`h-full transition-all ${active ? 'bg-emerald-600' : 'bg-amber-600'}`}
                    style={{ width: `${active ? stayPct : cooldownPct}%` }}
                  />
                </div>
              </div>

              {/* Cargo Crates */}
              {active && (
                <section className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-bold text-base">
                      {lang === 'en' ? 'Export Cargo Crates (+65% Export Value)' : 'Export-Frachtkisten (+65 % Export-Prämie)'}
                    </h3>
                    <span className="text-xs font-mono-num text-[#5c4632]">
                      {loadedCount}/{crates.length} {lang === 'en' ? 'loaded' : 'verladen'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    {crates.map((crate, idx) => {
                      const item = CATALOG_BY_ID[crate.itemId];
                      const produceName = item
                        ? getItemProduceName(lang, item.id, item.produceName)
                        : crate.itemId;
                      const owned = gameState.inventory[crate.itemId] || 0;
                      const canLoad = !crate.loaded && owned >= crate.qty;

                      return (
                        <div
                          key={crate.id}
                          className={`p-4 rounded-xl border-2 flex flex-col justify-between gap-3 ${
                            crate.loaded
                              ? 'bg-emerald-50/75 border-emerald-300'
                              : canLoad
                              ? 'bg-white border-amber-400 shadow-xs'
                              : 'bg-[#fffdf8] border-[#d6c7ae]'
                          }`}
                        >
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-bold uppercase tracking-wide text-[#6e4a2e]">
                                {lang === 'en' ? `Wagon ${idx + 1}` : `Waggon ${idx + 1}`}
                              </span>
                              {crate.loaded && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-700 text-white text-[10px] font-bold">
                                  <Check className="w-3 h-3" /> {lang === 'en' ? 'Loaded' : 'Verladen'}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2.5">
                              <div
                                className="w-10 h-10 rounded-lg border-2 border-black/15 shrink-0 flex items-center justify-center"
                                style={{ backgroundColor: item?.pixelColor || '#b45309' }}
                              >
                                <span
                                  className="w-4 h-4 rounded-full border border-black/20"
                                  style={{ backgroundColor: item?.accentColor || '#fde68a' }}
                                />
                              </div>
                              <div className="min-w-0">
                                <div className="font-display font-bold text-sm truncate">
                                  {crate.qty}× {produceName}
                                </div>
                                <div
                                  className={`text-xs font-mono-num ${
                                    owned >= crate.qty ? 'text-emerald-800 font-semibold' : 'text-[#6e4a2e]'
                                  }`}
                                >
                                  {lang === 'en' ? 'Stock:' : 'Lager:'} {owned} / {crate.qty}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs font-mono-num">
                              <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold">
                                +{crate.rewardCoins} {lang === 'en' ? 'C' : 'M'}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-semibold">
                                +{crate.rewardXp} XP
                              </span>
                            </div>
                          </div>

                          <button
                            disabled={!canLoad}
                            onClick={() => onLoadCrate(crate.id)}
                            className={`w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                              crate.loaded
                                ? 'bg-emerald-100 text-emerald-800 cursor-default'
                                : canLoad
                                ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                                : 'bg-[#e8decb] text-[#8f7758] cursor-not-allowed'
                            }`}
                          >
                            {crate.loaded ? (
                              <>
                                <Check className="w-4 h-4" />
                                <span>{lang === 'en' ? 'Crate Loaded' : 'Im Waggon verstaut'}</span>
                              </>
                            ) : (
                              <>
                                <PackageCheck className="w-4 h-4" />
                                <span>{lang === 'en' ? 'Load Crate' : 'Kiste verladen'}</span>
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Export Bonus Chest Info */}
              <section className="p-4 rounded-xl bg-amber-50/80 border border-amber-300 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-display font-bold text-sm text-amber-950">
                    <Gift className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>
                      {lang === 'en'
                        ? 'Full Shipment Bonus Chest (All 3 Crates)'
                        : 'Export-Bonus-Truhe (alle 3 Kisten verladen)'}
                    </span>
                  </div>
                  {train?.bonusClaimed && (
                    <span className="px-2 py-0.5 rounded bg-emerald-700 text-white text-[10px] font-bold">
                      ✓ {lang === 'en' ? 'Claimed!' : 'Eingesammelt!'}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-num text-[#4a321f]">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white border border-amber-200">
                    <Coins className="w-3.5 h-3.5 text-amber-600" /> +{estBonusCoins} {lang === 'en' ? 'Coins' : 'Münzen'}
                  </span>
                  <span className="px-2 py-1 rounded bg-white border border-amber-200">+{estBonusXp} XP</span>
                  <span className="px-2 py-1 rounded bg-white border border-amber-200">
                    +2 {lang === 'en' ? 'Fertilizer' : 'Hof-Dünger'}
                  </span>
                  <span className="px-2 py-1 rounded bg-white border border-amber-200">
                    +1 {lang === 'en' ? 'Growth Elixir' : 'Wachstums-Elixier'}
                  </span>
                  <span className="px-2 py-1 rounded bg-white border border-amber-200">
                    +3 {lang === 'en' ? 'Pro Bait' : 'Profi-Angelköder'}
                  </span>
                </div>
                <p className="text-[11px] text-[#5c4632]">
                  {nextCompletedNum === 1
                    ? lang === 'en'
                      ? `1st full train guarantee: 1× ${getItemName(lang, 'station_clock', 'Historic Station Clock')} (+18 Charm)!`
                      : 'Garantiert beim 1. vollen Zug: 1× Historische Bahnhofsuhr (+18 Charme) fürs Bau-Menü!'
                    : nextCompletedNum === 2
                    ? lang === 'en'
                      ? `2nd full train guarantee: 1× ${getItemName(lang, 'vintage_locomotive_decor', 'Vintage Steam Locomotive')} (+28 Charm)!`
                      : 'Garantiert beim 2. vollen Zug: 1× Nostalgie-Lokomotive (+28 Charme) fürs Bau-Menü!'
                    : lang === 'en'
                    ? '25% bonus chance for exclusive Railway Decor on every completed export train!'
                    : '25 % Chance auf weitere exklusive Bahnhofs-Deko bei jedem voll beladenen Güterzug!'}
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
