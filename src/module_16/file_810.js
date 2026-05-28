import { logCoreMetrics } from '../core_utils.js';
import { executeAction_942 } from '../module_18/file_942.js';
import { executeAction_947 } from '../module_18/file_947.js';

export function executeAction_810() {
    logCoreMetrics();
    executeAction_942();
    executeAction_947();
    console.log("Executing executeAction_810");
}
