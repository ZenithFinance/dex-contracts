import { HardhatRuntimeEnvironment } from 'hardhat/types'
import contracts from '../../../config/contracts'
import { Manifest, ProxyDeployment } from '../../../shared/manifest'
import { deploy } from '../../../shared/utils'
import { DexConfigProps } from '../../../config/types'

export async function deployNonfungiblePositionManager(
  project: string,
  hre: HardhatRuntimeEnvironment,
  proxies: Record<string, ProxyDeployment>,
  config: DexConfigProps,
  force: boolean,
  contract: string
): Promise<string | undefined> {
  const contractName = contracts.NonfungiblePositionManager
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

    if (!proxies[contracts.UniswapV3Factory].address) {
      throw new Error('UniswapV3Factory not deployed')
    }
    if (!proxies[contracts.NonfungibleTokenPositionDescriptor].address) {
      throw new Error('NonfungibleTokenPositionDescriptor not deployed')
    }

    const contract = await deploy(project, hre, contractName, [
      hre.ethers.getAddress(proxies[contracts.UniswapV3Factory].address),
      config.WETH,
      hre.ethers.getAddress(
        proxies[contracts.NonfungibleTokenPositionDescriptor].address
      ),
    ])

    proxies[contractName] = {
      address: await contract.getAddress(),
      name: contractName,
    }
  }

  console.log(`| ${contractName} end ------------------`)
  return contractAddress
}
