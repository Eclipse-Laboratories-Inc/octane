import { Connection } from '@solana/web3.js';
import config from '../../../config.json';

// RPC_URL may carry an access token, so it lives in the environment only.
// config.json is public twice over: in this repo and in the GET /api response.
export const connection = new Connection(process.env.RPC_URL || config.rpcUrl, 'confirmed');
