import { DexConfigProps } from './types'
import { ZeroAddress, encodeBytes32String, getAddress } from 'ethers'

// dex config
export const dex: Record<number, DexConfigProps> = {
  // testnet
  688688: {
    WETH: getAddress('0x76aaaDA469D23216bE5f7C596fA25F282Ff9b364'),
    nativeCurrencyLabelBytes: encodeBytes32String('PHRS'),
    deployer: getAddress('0xf6a07fe10e28A70d1B0F36C7Eb7745d2BaE2a312'),
  },
  // devnet
  50002: {
    WETH: getAddress('0x00f2f47d1ed593Cf0AF0074173E9DF95afb0206C'),
    nativeCurrencyLabelBytes: encodeBytes32String('ETH'),
    deployer: getAddress('0xf6a07fe10e28A70d1B0F36C7Eb7745d2BaE2a312'),
  },
  97: {
    WETH: getAddress('0xae13d989daC2f0dEbFf460aC112a837C89BAa7cd'),
    nativeCurrencyLabelBytes: encodeBytes32String('ETH'),
    deployer: getAddress('0x84db4Ee49e51E0A75E0c76f53478223628483536'),
  },
}
