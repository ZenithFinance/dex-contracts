import { ethers } from 'hardhat'
import { sendTxn } from './shared/utils'

const main = async () => {
  const [signer] = await ethers.getSigners()
  //   const tx = await ethers.provider.getTransactionReceipt(
  //     '0x628a30250b6a991d6a2f5a5d6a03abfbe107a26d565e4e66c71f07f91eb963e4'
  //   )
  //   console.log(tx)
  //   console.log(tx?.logs)
  const token = await ethers.getContractAt(
    'ERC20',
    '0xd4071393f8716661958f766df660033b3d35fd29'
  )
  console.log(
    await token.balanceOf('0x073ebd8f7e6c932ce50a570593666ba60e83cce2')
  )
}
main().catch((error) => {
  console.error(error)
})
