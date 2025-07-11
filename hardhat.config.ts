import { HardhatUserConfig } from 'hardhat/config'
import '@nomicfoundation/hardhat-toolbox'

import './scripts/cmd/deploy'
import './scripts/cmd/setup'

import dotenv from 'dotenv'
import { parseEther } from 'ethers'

dotenv.config()

const config: HardhatUserConfig = {
  solidity: {
    version: '0.7.6',
    settings: {
      optimizer: {
        enabled: true,
        runs: 800,
      },
      metadata: {
        // do not include the metadata hash, since this is machine dependent
        // and we want all generated code to be deterministic
        // https://docs.soliditylang.org/en/v0.7.6/metadata.html
        bytecodeHash: 'none',
      },
    },
  },
  paths: {
    sources: './contracts',
  },
  networks: {
    hardhat: {
      forking: {
        url: 'https://api.zan.top/node/v1/pharos/testnet/1761472bf26745488907477d23719fb5',
        // blockNumber: 7467941,
      },
      accounts: [
        {
          privateKey: process.env.TEST_DEPLOYER as string, // deployer
          balance: parseEther('100').toString(),
        },
      ],
    },
    chapel: {
      url: 'https://data-seed-prebsc-1-s2.bnbchain.org:8545',
      gasPrice: 1100000000,
      accounts: [
        process.env.TEST_DEPLOYER as string, // deployer
      ],
    },
    pharosDevnet: {
      url: 'https://devnet.dplabs-internal.com',
      accounts: [
        process.env.TEST_DEPLOYER as string, // deployer
      ],
    },
    pharosTestnet: {
      url: 'https://api.zan.top/node/v1/pharos/testnet/cdc4bd58c93c420198a3b815ed0d5e4f',
      accounts: [
        process.env.TEST_DEPLOYER as string, // deployer
        process.env.TEST_USER as string, // deployer
      ],
    },
  },
  sourcify: {
    enabled: false,
  },
  etherscan: {
    apiKey: {
      pharos: 'empty',
    },
    customChains: [
      {
        network: 'pharos',
        chainId: 50002,
        urls: {
          apiURL: 'https://pharosscan.xyz/api',
          browserURL: 'https://pharosscan.xyz',
        },
      },
    ],
  },
}

export default config
