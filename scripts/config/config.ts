import { EthereumProvider } from 'hardhat/types'
import { Manifest } from '../shared/manifest'
import { dex } from './dex'

export const DEX_PROJECT = 'dex'
export function getConfig(project: string, chainId: number) {
  switch (project) {
    case 'dex':
      return dex[chainId]
    default:
      return
  }
}

export async function getContractAddresses(
  project: string,
  provider: EthereumProvider
) {
  const manifest = await Manifest.forNetwork(project, provider)
  const data = await manifest.read()
  return data.proxies
}
