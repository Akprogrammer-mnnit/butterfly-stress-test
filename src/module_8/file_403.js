import { logCoreMetrics } from '../core_utils.js';
import { executeAction_600 } from '../module_12/file_600.js';
import { executeAction_827 } from '../module_16/file_827.js';

export function executeAction_403() {
    logCoreMetrics();
    executeAction_600();
    executeAction_827();
    console.log("Executing executeAction_403");
}
