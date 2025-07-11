import { ethers, network } from 'hardhat'
import { DEX_PROJECT, getConfig, getContractAddresses } from '../config/config'
import { getChainId } from '../shared/provider'
import contracts from '../config/contracts'
import { sendTxn } from '../shared/utils'

async function main() {
  const config = getConfig(DEX_PROJECT, await getChainId(network.provider))
  const addresses = await getContractAddresses(DEX_PROJECT, network.provider)
  const contract = await ethers.getContractAt(
    'UniswapV3Factory',
    addresses[contracts.UniswapV3Factory].address
  )

  const token1 = await ethers.getContractAt(
    'ERC20',
    addresses[contracts.WrappedNativeToken].address
  )
  const token0 = await ethers.getContractAt(
    'ERC20',
    addresses['TestERC20'].address
  )

  const fees = 500
  const gasLimit = await contract.createPool.estimateGas(
    await token0.getAddress(),
    await token1.getAddress(),
    fees
  )
  await sendTxn(
    contract.createPool(
      await token0.getAddress(),
      await token1.getAddress(),
      fees,
      { gasLimit: (gasLimit * 12n) / 10n }
    ),
    `createPool tokenA: ${
      addresses[contracts.WrappedNativeToken].address
    }, tokenB: ${addresses['TestERC20'].address}, fees: ${fees}`
  )
}
main().catch((error) => {
  console.error(error)
})
