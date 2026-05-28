import { logCoreMetrics } from '../core_utils.js';
import { executeAction_937 } from '../module_18/file_937.js';
import { executeAction_875 } from '../module_17/file_875.js';

export function executeAction_900() {
    logCoreMetrics();
    executeAction_937();
    executeAction_875();
    console.log("Executing executeAction_900");
}
