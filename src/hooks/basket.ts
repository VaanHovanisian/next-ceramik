import { CreateBasketCartValues, IBasketCardCurrent} from "@/@types/basket";
import { fetcher } from "@/lib/fetcher";
import { getBasketDetails } from "@/lib/get-basket-details";
import { ApiRouts } from "@/services/constants";
import { axiosInstance } from "@/services/instance";
import useSWR from "swr";



interface ReturnProps {
  items: IBasketCardCurrent[];
  totalAmount: number;
  error: boolean;
  isLoading: boolean;
  isValidating: boolean;
  updateProduct: (id: number, quantity: number) => Promise<void>;
  removeProduct: (id: number) => Promise<void>;
  addProduct: (values: CreateBasketCartValues) => Promise<void>;
}

export const useBasket = (): ReturnProps => {
  const {
    data: basket,
    error,
    isLoading,
    mutate,
    isValidating,
  } = useSWR(ApiRouts.BASKET, fetcher, { revalidateOnFocus: false });
console.log(basket);

  const data =
    basket?.products?.length > 0
      ? getBasketDetails(basket)
      : { items: [], totalAmount: 0 };
      console.log(data);
      

  const updateProduct = async (id: number, quantity: number) => {
    const updateData = (
      await axiosInstance.patch(ApiRouts.BASKET + "/" + id, {
        quantity,
      })
    ).data;
    mutate(getBasketDetails(updateData), { populateCache: false });
  };

  const removeProduct = async (id: number) => {
    const updateData = (await axiosInstance.delete(ApiRouts.BASKET + "/" + id))
      .data;
    mutate(getBasketDetails(updateData), { populateCache: false });
  };

  const addProduct = async (values: CreateBasketCartValues) => {
    const updateData = (await axiosInstance.post(ApiRouts.BASKET, values)).data;
    mutate(getBasketDetails(updateData));
  };

  return {
    items: data.items,
    totalAmount: data.totalAmount,
    error,
    isLoading,
    isValidating,
    updateProduct,
    removeProduct,
    addProduct,
  };
 };
