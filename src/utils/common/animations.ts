import {
  LIST_ITEM_DELAY,
  LIST_ITEM_ENTERING,
} from '@/src/constants/common/screen';

export const getEnteringAnimation = (animatedIndex?: number) => {
  if (animatedIndex === undefined) {
    return undefined;
  }

  return LIST_ITEM_ENTERING.delay(animatedIndex * LIST_ITEM_DELAY);
};
