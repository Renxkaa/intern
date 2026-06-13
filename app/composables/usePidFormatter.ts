/**
 * Format/unformat Thai PID (13-digit national ID) as 0-0000-00000-00-0.
 */
export const PID_MASK = "0-0000-00000-00-0";

const PID_LENGTH = 13;
const DASH_POSITIONS = [1, 5, 10, 12]; // positions where dashes are inserted

/**
 * Insert dashes into a raw PID string.
 * e.g. "3730100699187" → "3-7301-00069-91-8"
 */
export const formatPid = (raw: string): string => {
  const digits = raw.replace(/\D/g, "").slice(0, PID_LENGTH);
  let result = "";
  for (let i = 0; i < digits.length; i++) {
    if (DASH_POSITIONS.includes(i)) result += "-";
    result += digits[i];
  }
  return result;
};

/**
 * Remove dashes from a formatted PID string.
 * e.g. "3-7301-00069-91-8" → "3730100699187"
 */
export const unformatPid = (formatted: string): string => {
  return formatted.replace(/\D/g, "").slice(0, PID_LENGTH);
};

/**
 * Composables for working with PID fields in forms.
 *
 * Usage:
 *   const { authPidDisplay, authPidRaw, coPidDisplay, coPidRaw } = usePidFormatter(form);
 *   // Bind authPidDisplay / coPidDisplay to text-field v-model (display with mask)
 *   // Use authPidRaw / coPidRaw for API calls / DTO building
 */
export const usePidFormatter = () => {
  /**
   * Create a computed-like pair for a PID field on a reactive form object.
   * Returns [displayValue, rawValue] — bind display to v-model, read raw for backend.
   */
  const pidBinding = (formValue: { value: string }) => {
    const display = computed({
      get: () => formatPid(formValue.value),
      set: (val: string) => {
        formValue.value = unformatPid(val);
      },
    });
    const raw = computed(() => unformatPid(formValue.value));
    return { display, raw };
  };

  return { pidBinding, formatPid, unformatPid, PID_MASK };
};
