import { logCoreMetrics } from '../core_utils.js';
import { executeAction_575 } from '../module_11/file_575.js';
import { executeAction_764 } from '../module_15/file_764.js';

export function executeAction_805() {
    logCoreMetrics();
    executeAction_575();
    executeAction_764();
    console.log("Executing executeAction_805");
}
