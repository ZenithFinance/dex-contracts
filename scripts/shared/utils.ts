import {
  BigNumberish,
  ContractTransactionResponse,
  Overrides,
  BaseContract,
  Signer,
} from 'ethers'
import { FactoryOptions, HardhatRuntimeEnvironment } from 'hardhat/types'

import { Manifest } from './manifest'

export function getOverrides(
  hre: HardhatRuntimeEnvironment
): Overrides | undefined {
  let gasLimit: BigNumberish | undefined, gasPrice: BigNumberish | undefined
  if (hre.network.config.gas != 'auto') {
    gasLimit = hre.ethers.parseUnits(`${hre.network.config.gas}`, 0)
  }
  if (hre.network.config.gasPrice != 'auto') {
    gasPrice = hre.ethers.parseUnits(`${hre.network.config.gasPrice}`, 0)
  }
  return {
    gasLimit: gasLimit,
    gasPrice: gasPrice,
  }
}

// 部署
export async function deploy(
  project: string,
  hre: HardhatRuntimeEnvironment,
  name: string,
  params?: unknown[],
  signerOrOptions?: Signer | FactoryOptions
): Promise<
  BaseContract & {
    deploymentTransaction(): ContractTransactionResponse
  } & Omit<BaseContract, keyof BaseContract>
> {
  console.info(`Deploy ${name}:`)
  const contractFactory = await hre.ethers.getContractFactory(
    name,
    signerOrOptions
  )

  const contract = await contractFactory.deploy(...(params || []))
  await contract.waitForDeployment()
  const contractAddress = await contract.getAddress()

  console.info(`Deployed ${name} contract: ${contractAddress}`)
  const mainfest = await Manifest.forNetwork(project, hre.network.provider)
  await mainfest.addProxy({
    name: name,
    address: contractAddress,
  })
  return contract
}

// 发送交易
export async function sendTxn(
  txnPromise: Promise<ContractTransactionResponse>,
  label: string
) {
  console.info(`Processsing ${label}:`)
  const txn = await txnPromise
  console.info(`Sending ${label}...`)
  await txn.wait(2)
  console.info(`... Sent! ${txn.hash}`)
}
