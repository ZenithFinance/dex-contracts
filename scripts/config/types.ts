import { BigNumberish } from 'ethers'

export interface DexConfigProps {
  WETH: string // IETH9 token
  nativeCurrencyLabelBytes: string // NonfungibleTokenPositionDescriptor nativeCurrencyLabelBytes, ex: ETH / BNB / AVAX
  deployer: string // contract deployer
}
