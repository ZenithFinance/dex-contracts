import { HardhatRuntimeEnvironment } from 'hardhat/types'
import contracts from '../../../config/contracts'
import { Manifest, ProxyDeployment } from '../../../shared/manifest'
import { deploy } from '../../../shared/utils'
import { DexConfigProps } from '../../../config/types'

export async function deployUniswapV3Factory(
  project: string,
  hre: HardhatRuntimeEnvironment,
  proxies: Record<string, ProxyDeployment>,
  config: DexConfigProps,
  force: boolean,
  contract: string
): Promise<string | undefined> {
  const contractName = contracts.UniswapV3Factory
  console.log(`| ${contractName} start ------------------`)

  let contractAddress: string | undefined
  if (proxies[contractName]) {
    contractAddress = proxies[contractName].address
  }

  if (
    (!proxies[contractName] || force) &&
    (contract == '*' || contract.split(',').includes(contractName))
  ) {
    console.info(`Deploying ${contractName}...`)

    const contract = await deploy(project, hre, contractName)

    proxies[contractName] = {
      address: await contract.getAddress(),
      name: contractName,
    }
  }

  console.log(`| ${contractName} end ------------------`)
  return contractAddress
}
