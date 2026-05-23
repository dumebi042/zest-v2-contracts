import { describe, expect, it, beforeEach } from "vitest";
import { txOk, rov } from "@clarigen/test";
import { ASSET_IDS } from "../assetConfig";
import {
  initializeProtocol,
  contracts,
  deployer,
  alice,
  bob,
  executeDaoProposal,
  proposalCreateMultipleEgroups,
} from "../setup/helpers";
import {
  init_pyth,
  set_initial_price,
  set_price,
  PythFeedIds,
  scalePriceForPyth,
} from "../setup/helpers/pyth-helpers";

const market = contracts.market;
const marketVault = contracts.marketVault;
const vaultUsdc = contracts.vaultUsdc;
const sbtcToken = contracts.sbtc;
const usdcToken = contracts.usdc;

describe("audit: self-liquidation bad debt extraction", () => {
  beforeEach(async () => {
    initializeProtocol();

    init_pyth(deployer);
    executeDaoProposal(contracts.proposalSetPriceStaleness);
    await set_initial_price(PythFeedIds.BTC, scalePriceForPyth(60000, -8), deployer);
    await set_initial_price(PythFeedIds.USDC, scalePriceForPyth(1, -8), deployer);

    txOk(sbtcToken.mint(100000000n, alice), deployer);
    txOk(usdcToken.mint(1000000000000n, bob), deployer);
    txOk(vaultUsdc.deposit(500000000000n, 0n, bob), bob);

    executeDaoProposal(proposalCreateMultipleEgroups);
  });

  it("lets an underwater borrower liquidate themselves, keep collateral, and socialize remaining debt", async () => {
    txOk(market.collateralAdd(sbtcToken.identifier, 100000000n, null), alice);
    txOk(market.borrow(usdcToken.identifier, 42000000000n, null, null), alice);

    const alicePosition = rov(marketVault.resolve(alice));
    expect(rov(marketVault.getCollateral(alicePosition.id, ASSET_IDS.sbtc))).toBe(100000000n);

    await set_price(PythFeedIds.BTC, scalePriceForPyth(10000, -8), -8, deployer);

    const aliceSbtcWalletBefore = rov(sbtcToken.getBalance(alice)).value!;
    const aliceUsdcWalletBefore = rov(usdcToken.getBalance(alice)).value!;
    const debtBefore = rov(marketVault.debtScaled(alicePosition.id, ASSET_IDS.usdc));

    const result = txOk(
      market.liquidate(
        alice,
        sbtcToken.identifier,
        usdcToken.identifier,
        42000000000n,
        0n,
        alice,
        null
      ),
      alice
    );

    const aliceSbtcWalletAfter = rov(sbtcToken.getBalance(alice)).value!;
    const aliceUsdcWalletAfter = rov(usdcToken.getBalance(alice)).value!;
    const debtAfter = rov(marketVault.debtScaled(alicePosition.id, ASSET_IDS.usdc));

    expect(result.value.collateral).toBe(100000000n);
    expect(aliceSbtcWalletBefore).toBe(0n);
    expect(aliceSbtcWalletAfter).toBe(100000000n);
    expect(aliceUsdcWalletBefore - aliceUsdcWalletAfter).toBeLessThan(10000000000n);
    expect(debtBefore).toBeGreaterThan(0n);
    expect(debtAfter).toBe(0n);
    expect(aliceUsdcWalletAfter).toBeGreaterThan(32000000000n);
  });

  it("does not require an explicit collateral receiver because self-liquidator is the default receiver", async () => {
    txOk(market.collateralAdd(sbtcToken.identifier, 100000000n, null), alice);
    txOk(market.borrow(usdcToken.identifier, 42000000000n, null, null), alice);

    const alicePosition = rov(marketVault.resolve(alice));
    await set_price(PythFeedIds.BTC, scalePriceForPyth(10000, -8), -8, deployer);

    const aliceSbtcWalletBefore = rov(sbtcToken.getBalance(alice)).value!;
    const aliceUsdcWalletBefore = rov(usdcToken.getBalance(alice)).value!;

    const result = txOk(
      market.liquidate(
        alice,
        sbtcToken.identifier,
        usdcToken.identifier,
        42000000000n,
        0n,
        null,
        null
      ),
      alice
    );

    const aliceSbtcWalletAfter = rov(sbtcToken.getBalance(alice)).value!;
    const aliceUsdcWalletAfter = rov(usdcToken.getBalance(alice)).value!;
    const debtAfter = rov(marketVault.debtScaled(alicePosition.id, ASSET_IDS.usdc));

    expect(result.value.debt).toBe(9090909090n);
    expect(result.value.collateral).toBe(100000000n);
    expect(aliceSbtcWalletBefore).toBe(0n);
    expect(aliceSbtcWalletAfter).toBe(100000000n);
    expect(aliceUsdcWalletBefore - aliceUsdcWalletAfter).toBe(9090909090n);
    expect(debtAfter).toBe(0n);
  });
});
