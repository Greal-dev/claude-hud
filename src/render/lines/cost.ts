import type { RenderContext } from '../../types.js';
import { resolveSessionCost, estimateTurnCostUsd, formatUsd } from '../../cost.js';
import { t } from '../../i18n/index.js';
import { label } from '../colors.js';

export function renderCostEstimate(ctx: RenderContext): string | null {
  if (ctx.config?.display?.showCost !== true) {
    return null;
  }

  const cost = resolveSessionCost(ctx.stdin, ctx.transcript.sessionTokens);
  if (!cost) {
    return null;
  }

  const labelKey = cost.source === 'native' ? 'label.cost' : 'label.estimatedCost';
  let text = `${t(labelKey)} ${formatUsd(cost.totalUsd)}`;

  // Per-turn cost rides alongside the session cost when opted in. It is always
  // an estimate; only shown once a turn has accrued tokens.
  if (ctx.config?.display?.showTurnCost === true) {
    const turnUsd = estimateTurnCostUsd(ctx.stdin, ctx.transcript.turnTokens);
    if (turnUsd !== null) {
      text += ` ${t('label.turnCost')} ${formatUsd(turnUsd)}`;
    }
  }

  return label(text, ctx.config?.colors);
}
