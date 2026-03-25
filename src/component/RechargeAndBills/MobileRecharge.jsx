import { useState } from "react";
import { FloatingNumberInput } from "./FloatingNumberInput";
import { FloatingSelectInput } from "./FloatingSelectInput";

export function MobileRecharge() {
  const [rechargeType, setRechargeType] = useState("Prepaid")
  const [operator, setOperator] = useState("")
  const [circle, setCircle] = useState("")
  const [mobileNumber, setMobileNumber] = useState("");
  const [amount, setAmount] = useState("")
  const handleMobileChange = (event) => {
    const numericValue = event.target.value.replace(/\D/g, "").slice(0, 10);
    setMobileNumber(numericValue);
  };
  const handleAmountChange = (event) => {
    const numericValue = event.target.value.replace(/\D/g, "").slice(0, 10);
    setAmount(numericValue);
  };
  console.log(operator)
  return (
    <div className="flex w-full pb-5 justify-center">
      <div className="-mt-18 h-100 w-345 flex flex-col">
        <div className="flex flex-col w-105 bg-white px-10 pt-5 pb-10 rounded-xl gap-5 overflow-hidden">
          <div className="flex flex-col gap-2">
            <div className="text-lg font-medium mt-4">Heading section</div>
            <div className="flex gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="rechargeType"
                  value="Prepaid"
                  checked={rechargeType === "Prepaid"}
                  onChange={(e) => setRechargeType(e.target.value)}
                  className="appearance-none w-4 h-4 rounded-full border-2 border-gray-400 flex items-center justify-center 
                hover:border-sky-400
                checked:border-sky-400
                checked:before:content-[''] checked:before:w-2 checked:before:h-2 
                checked:before:bg-sky-400 checked:before:rounded-full
                transition-all duration-200 ease-in-out"
                />
                <span className="text-md text-gray-500">Prepaid</span>
              </label>

              {/* Round Trip */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="rechargeType"
                  value="Postpaid"
                  checked={rechargeType === "Postpaid"}
                  onChange={(e) => setRechargeType(e.target.value)}
                  className="appearance-none w-4 h-4 rounded-full border-2 border-gray-400 flex items-center justify-center 
                hover:border-sky-400
                checked:border-sky-400
                checked:before:content-[''] checked:before:w-2 checked:before:h-2 
                checked:before:bg-sky-400 checked:before:rounded-full
                transition-all duration-200 ease-in-out"
                />
                <span className="text-md text-gray-500">Postpaid</span>
              </label>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div>
              <FloatingNumberInput
                id="recharge-mobile-number"
                label="Mobile Number"
                value={mobileNumber}
                onChange={handleMobileChange}
              />
            </div>
            <div>
              <FloatingSelectInput
                id="recharge-mobile-operator"
                label="Operator"
                value={operator}
                options={["Airtel", "BSNL", "Jio", "MTNL", "Vi"]}
                onChange={(e) => setOperator(e.target.value)}
              />
            </div>
            {operator!=="" && <div>
              <FloatingSelectInput
                id="recharge-operator-circle"
                label="Circle"
                value={circle}
                options={["All circles", "Delhi", "Madhya Pradesh", "Uttar Pradesh", "West Bengal"]}
                onChange={(e) => setCircle(e.target.value)}
              />
            </div>}
            <div>
              <FloatingNumberInput
                id="recharge-mobile-amount"
                label="Amount"
                value={amount}
                onChange={handleAmountChange}
              />
            </div>
            <div className="h-20"></div>
          </div>
        </div>
      </div>
    </div>
  );
}