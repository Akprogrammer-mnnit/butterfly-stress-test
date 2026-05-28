import { logCoreMetrics } from '../core_utils.js';
import { executeAction_702 } from '../module_14/file_702.js';
import { executeAction_908 } from '../module_18/file_908.js';
import { executeAction_699 } from '../module_13/file_699.js';

export function executeAction_884() {
    logCoreMetrics();
    executeAction_702();
    executeAction_908();
    executeAction_699();
    console.log("Executing executeAction_884");
}
