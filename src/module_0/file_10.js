import { logCoreMetrics } from '../core_utils.js';
import { executeAction_11 } from '../module_0/file_11.js';
import { executeAction_113 } from '../module_2/file_113.js';
import { executeAction_120 } from '../module_2/file_120.js';

export function executeAction_10() {
    logCoreMetrics();
    executeAction_11();
    executeAction_113();
    executeAction_120();
    console.log("Executing executeAction_10");
}
