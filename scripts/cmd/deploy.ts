import '@nomicfoundation/hardhat-toolbox'
import { task } from 'hardhat/config'
import { getConfig } from '../config/config'
import { getChainId } from '../shared/provider'
import { Manifest } from '../shared/manifest'
import { boolean } from 'hardhat/internal/core/params/argumentTypes'
import { deployUniswapV3Factory } from './contract/UniswapV3Factory/deploy'
import { deployNonfungiblePositionManager } from './contract/NonfungiblePositionManager/deploy'
import { deployNonfungibleTokenPositionDescriptor } from './contract/NonfungibleTokenPositionDescriptor/deploy'
import { deployQuoterV2 } from './contract/QuoterV2/deploy'
import { deploySwapRouter02 } from './contract/SwapRouter02/deploy'
import { deployWrappedNativeToken } from './contract/WrappedNativeToken/deploy'
import { deployNFTDescriptor } from './contract/NFTDescriptor/deploy'
import { deployTestERC20 } from './contract/TestERC20/deploy'
import { deployUniswapInterfaceMulticall } from './contract/UniswapInterfaceMulticall/deploy'
import { deployTickLens } from './contract/TickLens/deploy'

// npx hardhat deploy --project xxx --network xxx
task('deploy', 'Start deploy contracts')
  .addParam('project', 'How to deploy "sourceChain" or "targetChain"?')
  .addParam(
    'contract',
    'Which contract to deploy(Please use "," to separate)? default: *',
    '*'
  )
  .addParam(
    'force',
    'Force deployment of proxy contract? default: false',
    false,
    boolean,
    true
  )
  .setAction(async ({ project, contract, force }, hre) => {
    await hre.run('compile')
    const config = getConfig(project, await getChainId(hre.network.provider))
    const manifest = await Manifest.forNetwork(project, hre.network.provider)
    const data = await manifest.read()
    if (!config) {
      console.error(`not found project: ${project} config`)
      return
    }

    // add new source-chain:
    //      npx hardhat deploy --network pharos --project dex  [--contract xxx] [--force true]
    // add new target-chain:
    //      npx hardhat deploy --network pharos --project dex  [--contract xxx] [--force true]

    // WETH, must contract == WrappedNativeToken ----------------------------------------------------------------------------------------------------
    await deployWrappedNativeToken(
      project,
      hre,
      data.proxies,
      config,
      force,
      contract
    )

    // TestToken, must contract == TestERC20 ----------------------------------------------------------------------------------------------------
    await deployTestERC20(project, hre, data.proxies, config, force, contract)

    // UniswapInterfaceMulticall ----------------------------------------------------------------------------------------------------
    await deployUniswapInterfaceMulticall(
      project,
      hre,
      data.proxies,
      config,
      force,
      contract
    )

    // UniswapV3Factory ----------------------------------------------------------------------------------------------------
    await deployUniswapV3Factory(
      project,
      hre,
      data.proxies,
      config,
      force,
      contract
    )

    // deployNFTDescriptor ----------------------------------------------------------------------------------------------------
    await deployNFTDescriptor(
      project,
      hre,
      data.proxies,
      config,
      force,
      contract
    )

    // NonfungibleTokenPositionDescriptor ----------------------------------------------------------------------------------------------------
    await deployNonfungibleTokenPositionDescriptor(
      project,
      hre,
      data.proxies,
      config,
      force,
      contract
    )

    // NonfungiblePositionManager ----------------------------------------------------------------------------------------------------
    await deployNonfungiblePositionManager(
      project,
      hre,
      data.proxies,
      config,
      force,
      contract
    )

    // QuoterV2 ----------------------------------------------------------------------------------------------------
    await deployQuoterV2(project, hre, data.proxies, config, force, contract)

    // SwapRouter02 ----------------------------------------------------------------------------------------------------
    await deploySwapRouter02(
      project,
      hre,
      data.proxies,
      config,
      force,
      contract
    )
    // TickLens ----------------------------------------------------------------------------------------------------
    await deployTickLens(project, hre, data.proxies, config, force, contract)
  })
