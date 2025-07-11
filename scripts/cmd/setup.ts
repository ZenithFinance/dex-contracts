import '@nomicfoundation/hardhat-toolbox'
import { task } from 'hardhat/config'
import { Manifest } from '../shared/manifest'
import { getConfig } from '../config/config'
import { getChainId } from '../shared/provider'
import { setupUniswapV3Factory } from './contract/UniswapV3Factory/setup'
import { setupNonfungiblePositionManager } from './contract/NonfungiblePositionManager/setup'
import { setupNonfungibleTokenPositionDescriptor } from './contract/NonfungibleTokenPositionDescriptor/setup'
import { setupQuoterV2 } from './contract/QuoterV2/setup'
import { setupSwapRouter02 } from './contract/SwapRouter02/setup'

task('setup', 'Initial configuration')
  .addParam('project', 'How to deploy "sourceChain" or "targetChain"?')
  .addParam(
    'contract',
    'Which contract to deploy(Please use "," to separate)? default: *',
    '*'
  )
  .setAction(async ({ project, contract }, hre) => {
    const chainId = await getChainId(hre.network.provider)

    const config = getConfig(project, chainId)

    const manifest = await Manifest.forNetwork(project, hre.network.provider)
    const data = await manifest.read()
    console.log('Contract length: ', Object.keys(data.proxies).length)
    if (Object.keys(data.proxies).length != 0 && config) {
      // setup source-chain:
      //    npx hardhat setup --project sourceChain --network chapel  [--contract xxx] [--force true]
      // setup target-chain:
      //    npx hardhat setup --project targetChain --network chapel  [--contract xxx] [--force true]

      // UniswapV3Factory ----------------------------------------------------------------------------------------------------
      await setupUniswapV3Factory(hre, data.proxies, config, contract)

      // NonfungiblePositionManager ----------------------------------------------------------------------------------------------------
      await setupNonfungiblePositionManager(hre, data.proxies, config, contract)

      // NonfungibleTokenPositionDescriptor ----------------------------------------------------------------------------------------------------
      await setupNonfungibleTokenPositionDescriptor(
        hre,
        data.proxies,
        config,
        contract
      )

      // QuoterV2 ----------------------------------------------------------------------------------------------------
      await setupQuoterV2(hre, data.proxies, config, contract)

      // SwapRouter02 ----------------------------------------------------------------------------------------------------
      await setupSwapRouter02(hre, data.proxies, config, contract)
    }
  })
