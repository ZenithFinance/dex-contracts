import { ethers, network } from 'hardhat'
import { DEX_PROJECT, getContractAddresses } from '../config/config'
import contracts from '../config/contracts'
import { sendTxn } from '../shared/utils'

async function main() {
  const addresses = await getContractAddresses(DEX_PROJECT, network.provider)
  const tokenA = await ethers.getContractAt(
    'WrappedNativeToken',
    addresses['WPHRS'].address
  )

  await sendTxn(
    tokenA.deposit({
      value: ethers.parseEther('80000'),
      gasLimit: 49959n,
    }),
    'tokenA.deposit 1 ETH'
  )
}
main().catch((error) => {
  console.error(error)
})
