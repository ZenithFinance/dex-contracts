import { ethers, network } from 'hardhat'
import { DEX_PROJECT, getConfig, getContractAddresses } from '../config/config'
import { getChainId } from '../shared/provider'
import contracts from '../config/contracts'
import { sendTxn } from '../shared/utils'

async function main() {
  const [signer] = await ethers.getSigners()
  const config = getConfig(DEX_PROJECT, await getChainId(network.provider))
  const addresses = await getContractAddresses(DEX_PROJECT, network.provider)
  const router = await ethers.getContractAt(
    'SwapRouter02',
    addresses[contracts.SwapRouter02].address
  )
  //   const pool = await ethers.getContractAt(
  //     'UniswapV3Pool',
  //     '0x1049B57c3e59DCA685E9743b5FE5f0b43D287582'
  //   )

  const token0 = await ethers.getContractAt('ERC20', addresses['USDT'].address)
  const token1 = await ethers.getContractAt('ERC20', addresses['WPHRS'].address)

  const fees = 500

  //   const slot0 = await pool.slot0()
  //   console.log(slot0)
  //   console.log(signer.address)
  //   await sendTxn(
  //     token0.approve(await router.getAddress(), ethers.MaxUint256),
  //     'approve'
  //   )
  const gas = await router.exactInputSingle.estimateGas({
    tokenIn: await token0.getAddress(),
    tokenOut: await token1.getAddress(),
    fee: fees,
    recipient: signer.address,
    amountIn: ethers.parseUnits('10000000', 6),
    amountOutMinimum: 0,
    sqrtPriceLimitX96: 0n,
  })
  await sendTxn(
    router.exactInputSingle(
      {
        tokenIn: await token0.getAddress(),
        tokenOut: await token1.getAddress(),
        fee: fees,
        recipient: signer.address,
        amountIn: ethers.parseUnits('10000000', 6),
        amountOutMinimum: 0,
        sqrtPriceLimitX96: 0n,
      },
      {
        gasLimit: (gas * 12n) / 10n,
      }
    ),
    'contract.exactInputSingle'
  )
}
main().catch((error) => {
  console.error(error)
})
