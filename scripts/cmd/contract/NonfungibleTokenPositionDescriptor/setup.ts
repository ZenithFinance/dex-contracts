import { HardhatRuntimeEnvironment } from 'hardhat/types'
import contracts from '../../../config/contracts'
import { ProxyDeployment } from '../../../shared/manifest'
import { DexConfigProps } from '../../../config/types'
import { sendTxn } from '../../../shared/utils'

export async function setupNonfungibleTokenPositionDescriptor(
  hre: HardhatRuntimeEnvironment,
  proxies: Record<string, ProxyDeployment>,
  config: DexConfigProps,
  contract: string
) {
  const contractName = contracts.NonfungibleTokenPositionDescriptor

  if (contract == '*' || contract.split(',').includes(contractName)) {
    const contractAddress = proxies[contractName].address
    if (contractAddress) {
      console.log(`| ${contractName} start ------------------`)

      console.log(`| ${contractName} end ------------------`)
    }
  }
}
