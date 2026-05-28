import { logCoreMetrics } from '../core_utils.js';
import { executeAction_771 } from '../module_15/file_771.js';
import { executeAction_80 } from '../module_1/file_80.js';

export function executeAction_596() {
    logCoreMetrics();
    executeAction_771();
    executeAction_80();
    console.log("Executing executeAction_596");
}
