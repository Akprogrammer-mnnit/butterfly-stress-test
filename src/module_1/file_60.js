import { logCoreMetrics } from '../core_utils.js';
import { executeAction_302 } from '../module_6/file_302.js';
import { executeAction_689 } from '../module_13/file_689.js';

export function executeAction_60() {
    logCoreMetrics();
    executeAction_302();
    executeAction_689();
    console.log("Executing executeAction_60");
}
