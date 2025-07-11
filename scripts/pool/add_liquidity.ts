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
  const [signer] = await ethers.getSigners()
  //   const token0 = addresses[contracts.WrappedNativeToken].address
  //   const token1 = addresses['TestERC20'].address

  const token1 = await ethers.getContractAt(
    'WrappedNativeToken',
    // addresses[contracts.WrappedNativeToken].address
    addresses['WPHRS'].address
  )
  const token0 = await ethers.getContractAt('ERC20', addresses['USDT'].address)
  const fee = 500n
  const params = {
    token1: await token0.getAddress(),
    token0: await token1.getAddress(),
    fee,
    tickLower: -887220,
    tickUpper: 887220,
    amount0Desired: ethers.parseUnits('40000', 18),
    amount1Desired: ethers.parseUnits('663358', 18),
    amount0Min: 0n,
    amount1Min: 0n,
    recipient: signer.address,
    deadline: Math.floor(Date.now() / 1000) + 60 * 10,
  }

  const allowanceTokenA = await token1.allowance(
    signer.address,
    await contract.getAddress()
  )
  console.log('allowanceTokenA: ', allowanceTokenA)
  if (allowanceTokenA < params.amount1Desired) {
    // const approveTokenAGas = await token1.approve.estimateGas(
    //   await contract.getAddress(),
    //   params.amount1Desired
    // )
    await sendTxn(
      token1.approve(await contract.getAddress(), params.amount1Desired, {
        gasLimit: 1000000,
      }),
      `token1.approve ${params.amount1Desired}`
    )
  }

  const allowanceTokenB = await token0.allowance(
    signer.address,
    await contract.getAddress()
  )
  console.log('allowanceTokenB: ', allowanceTokenB)
  if (allowanceTokenB < params.amount0Desired) {
    // const approveTokenBGas = await token0.approve.estimateGas(
    //   await contract.getAddress(),
    //   params.amount0Desired
    // )
    await sendTxn(
      token0.approve(await contract.getAddress(), params.amount0Desired, {
        gasLimit: 1000000,
      }),
      `token0.approve ${params.amount0Desired}`
    )
  }
  //   console.log(params)
  //   const gasLimit = await contract.mint.estimateGas(params)
  //   console.log(gasLimit)
  await sendTxn(contract.mint(params, { gasLimit: 1000000n }), `mint`)
}
main().catch((error) => {
  console.error(error)
})
