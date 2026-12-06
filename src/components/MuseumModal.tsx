import React, { useMemo, useState } from 'react';
import {
  Award,
  Check,
  Coins,
  Fish,
  Landmark,
  Lock,
  Mountain,
  PackageCheck,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { CATALOG_BY_ID } from '../data/catalog';
import { MINE_RESOURCE_BY_ID } from '../data/mineCatalog';
import {
  MUSEUM_EXHIBITS,
  MUSEUM_WINGS,
  MuseumExhibitSpec,
  MuseumWingId,
} from '../data/museumAndTrain';
import {
  canDonateMuseumExhibit,
  findEligibleQualityDonation,
  getMuseumBonuses,
} from '../engine/gameLogic';
import { getItemName, getItemProduceName, Language } from '../i18n/translations';
import { GameState } from '../types/game';

interface MuseumModalProps {
  gameState: GameState;
  lang?: Language;
  onClose: () => void;
  onDonateExhibit: (exhibitId: string, chosenItemId?: string) => void;
}

const WING_ICONS: Record<MuseumWingId, React.ReactNode> = {
  wing_relics: <Mountain className="w-4 h-4" />,
  wing_fish: <Fish className="w-4 h-4" />,
  wing_quality: <Sparkles className="w-4 h-4" />,
  wing_artisan: <UtensilsCrossed className="w-4 h-4" />,
};

export const MuseumModal: React.FC<MuseumModalProps> = ({
  gameState,
  lang = 'de',
  onClose,
  onDonateExhibit,
}) => {
  const [activeWing, setActiveWing] = useState<MuseumWingId>('wing_relics');
  const [chosenQualityByExhibit, setChosenQualityByExhibit] = useState<Record<string, string>>({});

  const museum = gameState.museum || { donatedIds: [], exhibits: {}, allWingsRewarded: false };
  const donatedSet = useMemo(() => new Set(museum.donatedIds || []), [museum.donatedIds]);
  const bonuses = useMemo(() => getMuseumBonuses(museum), [museum]);

  const activeWingSpec = MUSEUM_WINGS.find((w) => w.id === activeWing) || MUSEUM_WINGS[0];
  const wingExhibits = useMemo(
    () => MUSEUM_EXHIBITS.filter((e) => e.wingId === activeWing),
    [activeWing]
  );

  const getEligibleQualityOptions = (spec: MuseumExhibitSpec): { id: string; label: string; qty: number }[] => {
    if (spec.requirement.kind !== 'quality') return [];
    const req = spec.requirement;
    const bag = gameState.qualityInventory?.[req.quality] || {};
    return Object.entries(bag)
      .filter(([id, qty]) => {
        if (qty <= 0) return false;
        const item = CATALOG_BY_ID[id];
        if (!item) return false;
        return !req.category || item.category === req.category;
      })
      .map(([id, qty]) => ({
        id,
        qty,
        label: getItemProduceName(lang, id, CATALOG_BY_ID[id]?.produceName || id),
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  };

  const getStockInfo = (spec: MuseumExhibitSpec): { owned: number; detail: string } => {
    if (spec.requirement.kind === 'relic') {
      const owned = gameState.mine?.relics?.[spec.requirement.resourceId] || 0;
      const resName = MINE_RESOURCE_BY_ID[spec.requirement.resourceId]?.name || spec.title;
      return {
        owned,
        detail:
          lang === 'en'
            ? `Mine Bag: ${owned}× ${spec.titleEn}`
            : `Minen-Beutel: ${owned}× ${resName}`,
      };
    }
    if (spec.requirement.kind === 'item') {
      const owned = gameState.inventory[spec.requirement.itemId] || 0;
      const itemMeta = CATALOG_BY_ID[spec.requirement.itemId];
      const label = getItemProduceName(lang, spec.requirement.itemId, itemMeta?.produceName || spec.title);
      return {
        owned,
        detail:
          lang === 'en'
            ? `Backpack: ${owned}× ${label}`
            : `Rucksack: ${owned}× ${label}`,
      };
    }
    const opts = getEligibleQualityOptions(spec);
    const totalQty = opts.reduce((s, o) => s + o.qty, 0);
    return {
      owned: totalQty,
      detail:
        totalQty > 0
          ? lang === 'en'
            ? `Available: ${totalQty} eligible`
            : `Verfügbar: ${totalQty} passend`
          : lang === 'en'
          ? 'None in quality inventory yet'
          : 'Noch keine passende Qualitäts-Ernte',
    };
  };

  const pct = Math.round((bonuses.donatedCount / Math.max(1, bonuses.totalCount)) * 100);
  const globeItem = CATALOG_BY_ID['museum_sun_globe'];

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/55 p-4">
      <div className="w-full max-w-5xl max-h-[88vh] flex flex-col bg-[#faf6ee] border-2 border-[#4a321f] rounded-2xl shadow-2xl overflow-hidden text-[#2b2118]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#4a321f] text-[#faf6ee]">
          <div className="flex items-center gap-3">
            <Landmark className="w-6 h-6 text-amber-300 shrink-0" />
            <div>
              <h2 className="font-display text-xl font-bold">
                {lang === 'en'
                  ? 'Village Museum & Exhibition Hall'
                  : 'Dorf-Museum & Ausstellungshalle'}
              </h2>
              <p className="text-xs text-amber-200/90 mt-0.5 font-mono-num">
                {lang === 'en'
                  ? `Exhibits donated: ${bonuses.donatedCount}/${bonuses.totalCount} (${pct}%) · +1% all prices & +0.5 shop visitors per exhibit`
                  : `Ausgestellte Stücke: ${bonuses.donatedCount}/${bonuses.totalCount} (${pct}%) · Jede Spende stärkt Hof & Hofladen`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label={lang === 'en' ? 'Close museum' : 'Museum schließen'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Active Bonuses & Grand Prize Summary */}
        <div className="px-6 py-3.5 bg-[#efe6d5] border-b border-[#d6c7ae] space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold text-[#4a321f]">
                <Award className="w-4 h-4 text-amber-700" />
                <span>{lang === 'en' ? 'Active Museum Bonuses:' : 'Aktive Museums-Boni:'}</span>
              </span>
              <span className="font-mono-num font-semibold text-emerald-800">
                {lang === 'en' ? 'All Sales' : 'Verkauf'} +{Math.round((bonuses.sellMult - 1) * 100)} % ·{' '}
                {lang === 'en' ? 'Shop Visitors' : 'Hofladen'} +{bonuses.extraShopVisitors}
                {bonuses.artisanSellMult > 1 ? ` · ${lang === 'en' ? 'Artisan' : 'Veredelung'} +10 %` : ''}
                {bonuses.mineValueMult > 1 ? ` · ${lang === 'en' ? 'Mine' : 'Mine'} +15 % / +15 Ausdauer` : ''}
                {bonuses.fishSizeBonus > 0 ? ` · ${lang === 'en' ? 'Fish' : 'Fisch'} +12 % / +15 % XP` : ''}
                {bonuses.qualityChanceBonus > 0 ? ` · ${lang === 'en' ? 'Gold/Giant' : 'Gold/Riesen'} +6 %` : ''}
              </span>
            </div>
            <div className="w-40 h-2.5 bg-[#d6c7ae] rounded-full overflow-hidden">
              <div className="h-full bg-amber-600 transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5c4632]">
            <span>
              {lang === 'en'
                ? 'Every donation also grants +2 Farm Shop Reputation, Coins, and Farm XP.'
                : 'Jede Stiftung bringt sofort Münzen, Hof-XP und +2 Hofladen-Ruf.'}
            </span>
            <span className={`font-semibold ${museum.allWingsRewarded ? 'text-emerald-800' : 'text-amber-900'}`}>
              {museum.allWingsRewarded
                ? lang === 'en'
                  ? '✓ Grand Prize unlocked: Sonnental Sun Globe!'
                  : '✓ Hauptpreis erhalten: Sonnental-Globus!'
                : lang === 'en'
                ? `Complete all 18 exhibits for: 1× ${getItemName(lang, 'museum_sun_globe', globeItem?.name || 'Sun Globe')}`
                : `Alle 18 Stücke = Hauptpreis: 1× ${globeItem?.name || 'Sonnental-Globus'} (+35 Charme)`}
            </span>
          </div>
        </div>

        {/* 4 Wing Tabs */}
        <div className="flex items-center gap-2 px-6 py-2.5 bg-[#f5efe3] border-b border-[#dfd3be] overflow-x-auto">
          {MUSEUM_WINGS.map((wing) => {
            const list = MUSEUM_EXHIBITS.filter((e) => e.wingId === wing.id);
            const doneCount = list.filter((e) => donatedSet.has(e.id)).length;
            const readyCount = list.filter((e) => canDonateMuseumExhibit(gameState, e)).length;
            const completed = doneCount >= list.length;
            const active = activeWing === wing.id;
            return (
              <button
                key={wing.id}
                onClick={() => setActiveWing(wing.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                  active
                    ? 'bg-[#4a321f] text-white border-[#2b2118]'
                    : completed
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-300 hover:bg-emerald-100'
                    : 'bg-[#efe6d5] text-[#4a321f] border-[#d6c7ae] hover:bg-[#e3d5be]'
                }`}
              >
                {WING_ICONS[wing.id]}
                <span>{lang === 'en' ? wing.titleEn : wing.title}</span>
                <span
                  className={`font-mono-num text-[10px] px-1.5 py-0.5 rounded ${
                    active
                      ? 'bg-white/20 text-white'
                      : completed
                      ? 'bg-emerald-700 text-white'
                      : 'bg-[#e2d5be] text-[#4a321f]'
                  }`}
                >
                  {doneCount}/{list.length}
                </span>
                {readyCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded bg-amber-500 text-white font-mono-num text-[10px] font-bold">
                    +{readyCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Wing Description + Exhibit Cards */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-300 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display font-bold text-base text-[#2b2118]">
                {lang === 'en' ? activeWingSpec.titleEn : activeWingSpec.title}
              </h3>
              <p className="text-xs text-[#5c4632] mt-0.5">
                {lang === 'en' ? activeWingSpec.descriptionEn : activeWingSpec.description}
              </p>
            </div>
            <div
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 ${
                bonuses.completedWings.includes(activeWingSpec.id)
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
                  : 'bg-white border-amber-300 text-amber-900'
              }`}
            >
              {bonuses.completedWings.includes(activeWingSpec.id) ? (
                <Check className="w-3.5 h-3.5 text-emerald-700" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-amber-700" />
              )}
              <span>
                {lang === 'en' ? 'Wing Bonus: ' : 'Flügel-Bonus: '}
                {lang === 'en' ? activeWingSpec.bonusLabelEn : activeWingSpec.bonusLabel}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {wingExhibits.map((spec) => {
              const isDonated = donatedSet.has(spec.id);
              const donatedRecord = museum.exhibits?.[spec.id];
              const eligible = !isDonated && canDonateMuseumExhibit(gameState, spec);
              const stock = getStockInfo(spec);
              const qualityOptions = spec.requirement.kind === 'quality' ? getEligibleQualityOptions(spec) : [];
              const defaultQualityChoice =
                chosenQualityByExhibit[spec.id] ||
                findEligibleQualityDonation(gameState, spec) ||
                qualityOptions[0]?.id ||
                '';

              return (
                <div
                  key={spec.id}
                  className={`p-4 rounded-xl border-2 flex flex-col justify-between gap-3 transition-all ${
                    isDonated
                      ? 'bg-emerald-50/75 border-emerald-300'
                      : eligible
                      ? 'bg-white border-amber-400 shadow-sm'
                      : 'bg-[#fffdf8] border-[#d6c7ae]'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className="w-10 h-10 rounded-lg border-2 border-black/15 shrink-0 flex items-center justify-center shadow-inner"
                          style={{ backgroundColor: spec.color }}
                        >
                          <span
                            className="w-4 h-4 rounded-full border border-black/20"
                            style={{ backgroundColor: spec.accentColor }}
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-display font-bold text-sm truncate">
                            {lang === 'en' ? spec.titleEn : spec.title}
                          </h4>
                          <div className="text-[11px] text-[#6e4a2e] truncate">
                            {lang === 'en' ? spec.subtitleEn : spec.subtitle}
                          </div>
                        </div>
                      </div>
                      {isDonated && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-700 text-white text-[10px] font-bold shrink-0">
                          <Check className="w-3 h-3" /> {lang === 'en' ? 'Exhibited' : 'Ausgestellt'}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono-num">
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold">
                        +{spec.rewardCoins} {lang === 'en' ? 'C' : 'M'}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-semibold">
                        +{spec.rewardXp} XP
                      </span>
                      <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-900 font-semibold">
                        +2 {lang === 'en' ? 'Rep' : 'Ruf'}
                      </span>
                    </div>
                  </div>

                  {isDonated ? (
                    <div className="pt-2 border-t border-emerald-200 text-xs text-emerald-900 space-y-0.5">
                      <div className="font-semibold">
                        {lang === 'en'
                          ? `Donated on Day ${donatedRecord?.donatedDay ?? '?'}`
                          : `Gestiftet an Tag ${donatedRecord?.donatedDay ?? '?'}`}
                      </div>
                      {donatedRecord?.donatedItemId && CATALOG_BY_ID[donatedRecord.donatedItemId] && (
                        <div className="text-[11px] text-emerald-800">
                          {lang === 'en' ? 'Exhibit:' : 'Exemplar:'}{' '}
                          {getItemProduceName(
                            lang,
                            donatedRecord.donatedItemId,
                            CATALOG_BY_ID[donatedRecord.donatedItemId].produceName
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="pt-2 border-t border-[#ece2d0] space-y-2">
                      <div className="text-[11px] text-[#5c4632] font-mono-num">{stock.detail}</div>

                      {qualityOptions.length > 1 && (
                        <select
                          value={defaultQualityChoice}
                          onChange={(e) =>
                            setChosenQualityByExhibit((prev) => ({ ...prev, [spec.id]: e.target.value }))
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg bg-[#faf6ee] border border-[#cbb799] text-xs font-medium text-[#2b2118]"
                        >
                          {qualityOptions.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              {opt.label} (×{opt.qty})
                            </option>
                          ))}
                        </select>
                      )}

                      <button
                        disabled={!eligible}
                        onClick={() => onDonateExhibit(spec.id, defaultQualityChoice || undefined)}
                        className={`w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                          eligible
                            ? 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs'
                            : 'bg-[#e8decb] text-[#8f7758] cursor-not-allowed'
                        }`}
                      >
                        {eligible ? (
                          <>
                            <PackageCheck className="w-4 h-4" />
                            <span>{lang === 'en' ? 'Donate & Exhibit' : 'Stiften & Ausstellen'}</span>
                          </>
                        ) : (
                          <>
                            <Coins className="w-3.5 h-3.5 opacity-75" />
                            <span>{lang === 'en' ? 'Item Missing' : 'Fehlt noch im Lager'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
