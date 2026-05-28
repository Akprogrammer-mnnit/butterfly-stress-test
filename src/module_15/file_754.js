import { logCoreMetrics } from '../core_utils.js';
import { executeAction_554 } from '../module_11/file_554.js';
import { executeAction_895 } from '../module_17/file_895.js';
import { executeAction_690 } from '../module_13/file_690.js';

export function executeAction_754() {
    logCoreMetrics();
    executeAction_554();
    executeAction_895();
    executeAction_690();
    console.log("Executing executeAction_754");
}
