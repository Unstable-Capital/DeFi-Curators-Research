import { ethers } from "ethers";
import { rpcUrl } from './config/rpcConfig.js';

const provider = new ethers.JsonRpcProvider(rpcUrl["base"]);
const proxyAddress = "0xED39c969c75153987Ea341C4588557b2A36515b6";

// ABI for proxy + Safe implementation
const proxyAbi = [
  "function masterCopy() view returns (address)"
];

const safeAbi = [
  "function getModulesPaginated(address start, uint256 pageSize) view returns (address[] array, address next)"
];

// Safe module list sentinel
const SENTINEL = "0x0000000000000000000000000000000000000001";

async function getModules(safeAddress) {
  const safe = new ethers.Contract(safeAddress, safeAbi, provider);

  let start = SENTINEL;
  const pageSize = 50; // more than enough for most Safes

  let modules = [];

  while (true) {
    const [array, next] = await safe.getModulesPaginated(start, pageSize);
    modules = modules.concat(array);

    if (next === SENTINEL || next === ethers.ZeroAddress || next === start) {
      break;
    }

    start = next;
  }

  return modules;
}

(async () => {
  // Step 1: find implementation
  const proxy = new ethers.Contract(proxyAddress, proxyAbi, provider);
  const impl = await proxy.masterCopy();
  console.log("Singleton / master copy:", impl);

  // Step 2: enumerate modules from the proxy itself (NOT implementation)
  const modules = await getModules(proxyAddress);

  console.log("Enabled modules:");
  if (modules.length === 0) {
    console.log("  → No modules enabled.");
  } else {
    for (let m of modules) console.log("  →", m);
  }
})();
