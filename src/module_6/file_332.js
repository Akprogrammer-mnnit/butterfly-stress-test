import { logCoreMetrics } from '../core_utils.js';
import { executeAction_680 } from '../module_13/file_680.js';
import { executeAction_383 } from '../module_7/file_383.js';

export function executeAction_332() {
    logCoreMetrics();
    executeAction_680();
    executeAction_383();
    console.log("Executing executeAction_332");
}
