import {
  Button,
  Dialog,
  DialogPanel,
  DialogTitle,
  DialogBackdrop,
} from "@headlessui/react";
import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import Status from "./Status";

function ProductViewModal({
  open,
  setOpen,
  product,
  isAvailable,
  buttonLoader,
}) {
  const {
    id,
    name,
    description,
    price,
    quantity,
    image,
    specialPrice,
    discount,
  } = product || {};

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Dialog
        open={open}
        as="div"
        className="relative z-10"
        onClose={handleClose}
      >
        <DialogBackdrop className="fixed inset-0 bg-gray-500 opacity-75 transition-opacity" />
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="relative transform overflow-hidden rounded-lg bg-white px-4 pt-5 pb-4 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6"
            >
              {image && (
                <div className="flex justify-center aspect-3/2 mb-2">
                  <img
                    className="w-full h-full object-cover rounded-lg"
                    src={image}
                    alt={name}
                  />
                </div>
              )}

              <div className="mt-3 text-center sm:mt-5">
                <DialogTitle
                  as="h3"
                  className="text-base/7 font-medium text-slate-900"
                >
                  {name}
                </DialogTitle>
                <p className="mt-2 text-sm/6 text-slate-700">{description}</p>
              </div>

              <div className="p-2 flex items-center justify-between gap-3">
                {specialPrice ? (
                  <div className="flex flex-col">
                    <span className="text-gray-500 line-through">
                      {price &&
                        price.toLocaleString("en-US", {
                          style: "currency",
                          currency: "USD",
                        })}
                    </span>
                    <span className="text-lg font-bold text-red-500">
                      {specialPrice.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })}
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col">
                    {" "}
                    <span className="text-gray-500">
                      {price &&
                        price.toLocaleString("en-US", {
                          style: "currency",
                          currency: "USD",
                        })}
                    </span>
                  </div>
                )}

                <div>
                  {isAvailable ? (
                    <Status
                      text="Available"
                      icon={FaShoppingCart}
                      bg="bg-green-100"
                      color="text-green-800"
                    />
                  ) : (
                    <Status
                      text="Out of Stock"
                      icon={FaShoppingCart}
                      bg="bg-red-300  "
                      color="text-gray-800"
                    />
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-self-end">
                <Button
                  className="inline-flex items-center gap-2 rounded-md bg-gray-300 px-3 py-1.5 text-sm/6 font-semibold text-black shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-600 data-open:bg-gray-700"
                  onClick={() => handleClose()}
                >
                  Close
                </Button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
}

export default ProductViewModal;
