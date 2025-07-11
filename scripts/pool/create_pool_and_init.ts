import { ethers, network } from 'hardhat'
import { DEX_PROJECT, getConfig, getContractAddresses } from '../config/config'
import { getChainId } from '../shared/provider'
import contracts from '../config/contracts'
import { sendTxn } from '../shared/utils'

async function main() {
  const config = getConfig(DEX_PROJECT, await getChainId(network.provider))
  const addresses = await getContractAddresses(DEX_PROJECT, network.provider)
  const contract = await ethers.getContractAt(
    'NonfungiblePositionManager',
    addresses[contracts.NonfungiblePositionManager].address
  )

  const tokenA = await ethers.getContractAt(
    'ERC20',
    addresses['USDC'].address
    // addresses[contracts.WrappedNativeToken].address
  )
  const tokenB = await ethers.getContractAt('ERC20', addresses['USDT'].address)

  const fees = 500
  const sqrtPriceX96 = 79228418910381602756494512401n

  //   const gasLimit =
  //     await contract.createAndInitializePoolIfNecessary.estimateGas(
  //       await tokenA.getAddress(),
  //       await tokenB.getAddress(),
  //       fees,
  //       sqrtPriceX96
  //     )
  await sendTxn(
    contract.createAndInitializePoolIfNecessary(
      await tokenA.getAddress(),
      await tokenB.getAddress(),
      fees,
      sqrtPriceX96,
      { gasLimit: 5000000n }
    ),
    `createPool tokenA: ${await tokenA.getAddress()}, tokenB: ${await tokenB.getAddress()}, fees: ${fees}`
  )
  //   console.log(gasLimit)
}
main().catch((error) => {
  console.error(error)
})
