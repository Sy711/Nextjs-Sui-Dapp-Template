import { isValidSuiAddress } from "@mysten/sui/utils";
import { suiClient } from "./index";
import { SuiObjectResponse } from "@mysten/sui/client";
import { categorizeSuiObjects, CategorizedObjects } from "@/utils/assetsHelpers";
import { createBetterTxFactory } from "@/hooks/useBetterTx";

export type IncrementCounterParams = {
  counterId: string;
};

/** 调用 counter::increment，需先部署合约并填入 Package ID 与 Counter 对象 ID */
export const incrementCounterTx = createBetterTxFactory<IncrementCounterParams>(
  (tx, networkVariables, params) => {
    tx.moveCall({
      target: `${networkVariables.Package}::counter::increment`,
      arguments: [tx.object(params.counterId)],
    });
    return tx;
  }
);

export const getUserProfile = async (address: string): Promise<CategorizedObjects> => {
  if (!isValidSuiAddress(address)) {
    throw new Error("Invalid Sui address");
  }

  let hasNextPage = true;
  let nextCursor: string | null = null;
  let allObjects: SuiObjectResponse[] = [];

  while (hasNextPage) {
    const response = await suiClient.getOwnedObjects({
      owner: address,
      options: {
        showContent: true,
      },
      cursor: nextCursor,
    });

    allObjects = allObjects.concat(response.data);
    hasNextPage = response.hasNextPage;
    nextCursor = response.nextCursor ?? null;
  }

  return categorizeSuiObjects(allObjects);
};
