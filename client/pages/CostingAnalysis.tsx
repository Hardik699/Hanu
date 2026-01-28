import { useState } from "react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator } from "lucide-react";

interface CostingInputs {
  productName: string;
  shipperBoxCost: number;
  shipperBoxQty: number;
  hygieneCostPerUnit: number;
  hygieneQtyPerKg: number;
  scavengerCostPerUnit: number;
  scavengerQtyPerKg: number;
  mapCostPerKg: number;
  smallerSizePackagingCost: number;
  monoCartonCostPerUnit: number;
  monoCartonQtyPerKg: number;
  stickerCostPerUnit: number;
  stickerQtyPerKg: number;
  butterPaperCostPerKg: number;
  butterPaperQtyPerKg: number;
  excessWeightPerKg: number;
  rmcCostPerKg: number;
  wastagePercentage: number;
}

interface CostingResults {
  shipperBoxCostPerKg: number;
  hygieneCostPerKg: number;
  scavengerCostPerKg: number;
  mapCostPerKg: number;
  smallerSizePackagingCostPerKg: number;
  monoCartonCostPerKg: number;
  stickerCostPerKg: number;
  butterPaperCostPerKg: number;
  excessStockCostPerKg: number;
  materialWastageCostPerKg: number;
  totalPackagingHandlingCost: number;
}

const initialInputs: CostingInputs = {
  productName: "",
  shipperBoxCost: 0,
  shipperBoxQty: 0,
  hygieneCostPerUnit: 0,
  hygieneQtyPerKg: 0,
  scavengerCostPerUnit: 0,
  scavengerQtyPerKg: 0,
  mapCostPerKg: 0,
  smallerSizePackagingCost: 0,
  monoCartonCostPerUnit: 0,
  monoCartonQtyPerKg: 0,
  stickerCostPerUnit: 0,
  stickerQtyPerKg: 0,
  butterPaperCostPerKg: 0,
  butterPaperQtyPerKg: 0,
  excessWeightPerKg: 0,
  rmcCostPerKg: 0,
  wastagePercentage: 0,
};

export default function CostingAnalysis() {
  const [inputs, setInputs] = useState<CostingInputs>(initialInputs);
  const [results, setResults] = useState<CostingResults | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: value === "" ? 0 : parseFloat(value),
    }));
  };

  const calculateCosts = () => {
    // 1. Shipper Box Cost / Kg
    const shipperBoxCostPerKg =
      inputs.shipperBoxQty > 0
        ? inputs.shipperBoxCost / inputs.shipperBoxQty
        : 0;

    // 2. Hygiene Cost / Kg
    const hygieneCostPerKg = inputs.hygieneCostPerUnit * inputs.hygieneQtyPerKg;

    // 3. Scavenger Cost / Kg
    const scavengerCostPerKg =
      inputs.scavengerCostPerUnit * inputs.scavengerQtyPerKg;

    // 4. MAP Cost / Kg (direct input)
    const mapCostPerKg = inputs.mapCostPerKg;

    // 5. Smaller Size Packaging Cost / Kg (direct input)
    const smallerSizePackagingCostPerKg = inputs.smallerSizePackagingCost;

    // 6. Mono Carton Cost / Kg
    const monoCartonCostPerKg =
      inputs.monoCartonCostPerUnit * inputs.monoCartonQtyPerKg;

    // 7. Sticker Cost / Kg
    const stickerCostPerKg = inputs.stickerCostPerUnit * inputs.stickerQtyPerKg;

    // 8. Butter Paper Cost / Kg
    const butterPaperCostPerKg =
      inputs.butterPaperCostPerKg * inputs.butterPaperQtyPerKg;

    // 9. Excess Stock Cost / Kg
    const excessStockCostPerKg = inputs.excessWeightPerKg * inputs.rmcCostPerKg;

    // Material Wastage Cost / Kg
    const wastageBaseSum =
      shipperBoxCostPerKg +
      hygieneCostPerKg +
      scavengerCostPerKg +
      monoCartonCostPerKg +
      stickerCostPerKg +
      butterPaperCostPerKg;
    const materialWastageCostPerKg =
      (wastageBaseSum * inputs.wastagePercentage) / 100;

    // Total Packaging & Handling Cost / Kg
    const totalPackagingHandlingCost =
      shipperBoxCostPerKg +
      hygieneCostPerKg +
      scavengerCostPerKg +
      mapCostPerKg +
      smallerSizePackagingCostPerKg +
      monoCartonCostPerKg +
      stickerCostPerKg +
      butterPaperCostPerKg +
      excessStockCostPerKg +
      materialWastageCostPerKg;

    setResults({
      shipperBoxCostPerKg,
      hygieneCostPerKg,
      scavengerCostPerKg,
      mapCostPerKg,
      smallerSizePackagingCostPerKg,
      monoCartonCostPerKg,
      stickerCostPerKg,
      butterPaperCostPerKg,
      excessStockCostPerKg,
      materialWastageCostPerKg,
      totalPackagingHandlingCost,
    });
  };

  return (
    <Layout title="Costing Analysis">
      <>
        <PageHeader
          title="Costing Analysis"
          description="Calculate packaging & handling cost per Kg for products"
          breadcrumbs={[{ label: "Costing Analysis" }]}
          icon={
            <Calculator className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          }
        />

        <div className="space-y-6">
          {/* Product Details Section */}
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
            <h2 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">
              📦 Product Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Product Name
                </Label>
                <Input
                  type="text"
                  name="productName"
                  value={inputs.productName}
                  onChange={handleInputChange}
                  placeholder="Enter product name"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
            </div>
          </div>

          {/* 1. Shipper Box Cost Section */}
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-base font-semibold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                1
              </span>
              Shipper Box Cost
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Cost per Box (₹)
                </Label>
                <Input
                  type="number"
                  name="shipperBoxCost"
                  value={inputs.shipperBoxCost || ""}
                  onChange={handleInputChange}
                  placeholder="Cost per box"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Qty per Box (Kg)
                </Label>
                <Input
                  type="number"
                  name="shipperBoxQty"
                  value={inputs.shipperBoxQty || ""}
                  onChange={handleInputChange}
                  placeholder="Quantity in kg"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
            </div>
          </div>

          {/* 2. Hygiene Cost Section */}
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-base font-semibold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
              <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                2
              </span>
              Hygiene Cost
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Cost per Unit (₹)
                </Label>
                <Input
                  type="number"
                  name="hygieneCostPerUnit"
                  value={inputs.hygieneCostPerUnit || ""}
                  onChange={handleInputChange}
                  placeholder="Cost per unit"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Qty used per Kg
                </Label>
                <Input
                  type="number"
                  name="hygieneQtyPerKg"
                  value={inputs.hygieneQtyPerKg || ""}
                  onChange={handleInputChange}
                  placeholder="Quantity per kg"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
            </div>
          </div>

          {/* 3. Scavenger Cost Section */}
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-base font-semibold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
              <span className="bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                3
              </span>
              Scavenger Cost
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Cost per Unit (₹)
                </Label>
                <Input
                  type="number"
                  name="scavengerCostPerUnit"
                  value={inputs.scavengerCostPerUnit || ""}
                  onChange={handleInputChange}
                  placeholder="Cost per unit"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Qty used per Kg
                </Label>
                <Input
                  type="number"
                  name="scavengerQtyPerKg"
                  value={inputs.scavengerQtyPerKg || ""}
                  onChange={handleInputChange}
                  placeholder="Quantity per kg"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
            </div>
          </div>

          {/* 4. MAP Cost Section */}
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-base font-semibold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
              <span className="bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                4
              </span>
              MAP Cost
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Cost per Kg (₹)
                </Label>
                <Input
                  type="number"
                  name="mapCostPerKg"
                  value={inputs.mapCostPerKg || ""}
                  onChange={handleInputChange}
                  placeholder="Direct input"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
            </div>
          </div>

          {/* 5. Smaller Size Packaging Section */}
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-base font-semibold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
              <span className="bg-pink-100 dark:bg-pink-900 text-pink-700 dark:text-pink-300 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                5
              </span>
              Smaller Size Packaging Cost
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Cost per Kg (₹)
                </Label>
                <Input
                  type="number"
                  name="smallerSizePackagingCost"
                  value={inputs.smallerSizePackagingCost || ""}
                  onChange={handleInputChange}
                  placeholder="Direct input"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
            </div>
          </div>

          {/* 6. Mono Carton Cost Section */}
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-base font-semibold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
              <span className="bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                6
              </span>
              Mono Carton Cost
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Cost per Carton (₹)
                </Label>
                <Input
                  type="number"
                  name="monoCartonCostPerUnit"
                  value={inputs.monoCartonCostPerUnit || ""}
                  onChange={handleInputChange}
                  placeholder="Cost per carton"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Qty used per Kg
                </Label>
                <Input
                  type="number"
                  name="monoCartonQtyPerKg"
                  value={inputs.monoCartonQtyPerKg || ""}
                  onChange={handleInputChange}
                  placeholder="Quantity per kg"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
            </div>
          </div>

          {/* 7. Sticker Cost Section */}
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-base font-semibold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
              <span className="bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                7
              </span>
              Sticker Cost
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Cost per Sticker (₹)
                </Label>
                <Input
                  type="number"
                  name="stickerCostPerUnit"
                  value={inputs.stickerCostPerUnit || ""}
                  onChange={handleInputChange}
                  placeholder="Cost per sticker"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Qty used per Kg
                </Label>
                <Input
                  type="number"
                  name="stickerQtyPerKg"
                  value={inputs.stickerQtyPerKg || ""}
                  onChange={handleInputChange}
                  placeholder="Quantity per kg"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
            </div>
          </div>

          {/* 8. Butter Paper Cost Section */}
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-base font-semibold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
              <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                8
              </span>
              Butter Paper Cost
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Cost per Kg (₹)
                </Label>
                <Input
                  type="number"
                  name="butterPaperCostPerKg"
                  value={inputs.butterPaperCostPerKg || ""}
                  onChange={handleInputChange}
                  placeholder="Cost per kg"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Qty used per Kg
                </Label>
                <Input
                  type="number"
                  name="butterPaperQtyPerKg"
                  value={inputs.butterPaperQtyPerKg || ""}
                  onChange={handleInputChange}
                  placeholder="Quantity per kg"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
            </div>
          </div>

          {/* 9. Excess Stock Cost Section */}
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-base font-semibold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
              <span className="bg-cyan-100 dark:bg-cyan-900 text-cyan-700 dark:text-cyan-300 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                9
              </span>
              Excess Stock Cost
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Excess Weight per Kg
                </Label>
                <Input
                  type="number"
                  name="excessWeightPerKg"
                  value={inputs.excessWeightPerKg || ""}
                  onChange={handleInputChange}
                  placeholder="Excess weight"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  RMC Cost per Kg (₹)
                </Label>
                <Input
                  type="number"
                  name="rmcCostPerKg"
                  value={inputs.rmcCostPerKg || ""}
                  onChange={handleInputChange}
                  placeholder="RMC cost"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
            </div>
          </div>

          {/* Wastage Section */}
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-base font-semibold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-2xl">⚠️</span>
              Material Wastage
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Wastage Percentage (%)
                </Label>
                <Input
                  type="number"
                  name="wastagePercentage"
                  value={inputs.wastagePercentage || ""}
                  onChange={handleInputChange}
                  placeholder="Wastage %"
                  step="0.01"
                  className="border-slate-300 dark:border-slate-600"
                />
              </div>
            </div>
          </div>

          {/* Calculate Button */}
          <div className="flex justify-center">
            <Button
              onClick={calculateCosts}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-semibold"
            >
              Calculate All Costs
            </Button>
          </div>

          {/* Results Section */}
          {results && (
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">
                📤 Costing Results for:{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  {inputs.productName || "Product"}
                </span>
              </h2>

              {/* Step-by-Step Calculations */}
              <div className="mb-6 space-y-3 text-sm">
                <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded border border-blue-200 dark:border-blue-800">
                  <p className="font-medium text-blue-900 dark:text-blue-200">
                    1️⃣ Shipper Box Cost / Kg = {inputs.shipperBoxCost} ÷{" "}
                    {inputs.shipperBoxQty} ={" "}
                    <span className="font-bold">
                      ₹{results.shipperBoxCostPerKg.toFixed(2)}/Kg
                    </span>
                  </p>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded border border-blue-200 dark:border-blue-800">
                  <p className="font-medium text-blue-900 dark:text-blue-200">
                    2️⃣ Hygiene Cost / Kg = {inputs.hygieneCostPerUnit} ×{" "}
                    {inputs.hygieneQtyPerKg} ={" "}
                    <span className="font-bold">
                      ₹{results.hygieneCostPerKg.toFixed(2)}/Kg
                    </span>
                  </p>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded border border-blue-200 dark:border-blue-800">
                  <p className="font-medium text-blue-900 dark:text-blue-200">
                    3️⃣ Scavenger Cost / Kg = {inputs.scavengerCostPerUnit} ×{" "}
                    {inputs.scavengerQtyPerKg} ={" "}
                    <span className="font-bold">
                      ₹{results.scavengerCostPerKg.toFixed(2)}/Kg
                    </span>
                  </p>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded border border-blue-200 dark:border-blue-800">
                  <p className="font-medium text-blue-900 dark:text-blue-200">
                    4️⃣ MAP Cost / Kg ={" "}
                    <span className="font-bold">
                      ₹{results.mapCostPerKg.toFixed(2)}/Kg
                    </span>
                  </p>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded border border-blue-200 dark:border-blue-800">
                  <p className="font-medium text-blue-900 dark:text-blue-200">
                    5️⃣ Smaller Size Packaging Cost / Kg ={" "}
                    <span className="font-bold">
                      ₹{results.smallerSizePackagingCostPerKg.toFixed(2)}/Kg
                    </span>
                  </p>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded border border-blue-200 dark:border-blue-800">
                  <p className="font-medium text-blue-900 dark:text-blue-200">
                    6️⃣ Mono Carton Cost / Kg = {inputs.monoCartonCostPerUnit} ×{" "}
                    {inputs.monoCartonQtyPerKg} ={" "}
                    <span className="font-bold">
                      ₹{results.monoCartonCostPerKg.toFixed(2)}/Kg
                    </span>
                  </p>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded border border-blue-200 dark:border-blue-800">
                  <p className="font-medium text-blue-900 dark:text-blue-200">
                    7️⃣ Sticker Cost / Kg = {inputs.stickerCostPerUnit} ×{" "}
                    {inputs.stickerQtyPerKg} ={" "}
                    <span className="font-bold">
                      ₹{results.stickerCostPerKg.toFixed(2)}/Kg
                    </span>
                  </p>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded border border-blue-200 dark:border-blue-800">
                  <p className="font-medium text-blue-900 dark:text-blue-200">
                    8️⃣ Butter Paper Cost / Kg = {inputs.butterPaperCostPerKg} ×{" "}
                    {inputs.butterPaperQtyPerKg} ={" "}
                    <span className="font-bold">
                      ₹{results.butterPaperCostPerKg.toFixed(2)}/Kg
                    </span>
                  </p>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded border border-blue-200 dark:border-blue-800">
                  <p className="font-medium text-blue-900 dark:text-blue-200">
                    9️⃣ Excess Stock Cost / Kg = {inputs.excessWeightPerKg} ×{" "}
                    {inputs.rmcCostPerKg} ={" "}
                    <span className="font-bold">
                      ₹{results.excessStockCostPerKg.toFixed(2)}/Kg
                    </span>
                  </p>
                </div>

                <div className="bg-amber-50 dark:bg-amber-950 p-3 rounded border border-amber-200 dark:border-amber-800">
                  <p className="font-medium text-amber-900 dark:text-amber-200">
                    ⚠️ Material Wastage Cost / Kg ({inputs.wastagePercentage}%)
                    ={" "}
                    <span className="font-bold">
                      ₹{results.materialWastageCostPerKg.toFixed(2)}/Kg
                    </span>
                  </p>
                </div>
              </div>

              {/* Results Table */}
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-700 border-b border-slate-300 dark:border-slate-600">
                      <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white">
                        Cost Component
                      </th>
                      <th className="px-4 py-3 text-right font-semibold text-slate-900 dark:text-white">
                        Cost per Kg (₹)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750">
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                        Shipper Box Cost
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-slate-900 dark:text-white">
                        ₹{results.shipperBoxCostPerKg.toFixed(2)}
                      </td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750">
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                        Hygiene Cost
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-slate-900 dark:text-white">
                        ₹{results.hygieneCostPerKg.toFixed(2)}
                      </td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750">
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                        Scavenger Cost
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-slate-900 dark:text-white">
                        ₹{results.scavengerCostPerKg.toFixed(2)}
                      </td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750">
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                        MAP Cost
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-slate-900 dark:text-white">
                        ₹{results.mapCostPerKg.toFixed(2)}
                      </td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750">
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                        Smaller Size Packaging Cost
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-slate-900 dark:text-white">
                        ₹{results.smallerSizePackagingCostPerKg.toFixed(2)}
                      </td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750">
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                        Mono Carton Cost
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-slate-900 dark:text-white">
                        ₹{results.monoCartonCostPerKg.toFixed(2)}
                      </td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750">
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                        Sticker Cost
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-slate-900 dark:text-white">
                        ₹{results.stickerCostPerKg.toFixed(2)}
                      </td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750">
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                        Butter Paper Cost
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-slate-900 dark:text-white">
                        ₹{results.butterPaperCostPerKg.toFixed(2)}
                      </td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750">
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                        Excess Stock Cost
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-slate-900 dark:text-white">
                        ₹{results.excessStockCostPerKg.toFixed(2)}
                      </td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-700 bg-amber-50 dark:bg-amber-950">
                      <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">
                        Material Wastage Cost
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-amber-900 dark:text-amber-200">
                        ₹{results.materialWastageCostPerKg.toFixed(2)}
                      </td>
                    </tr>
                    <tr className="bg-green-100 dark:bg-green-900 border-t-2 border-green-300 dark:border-green-700">
                      <td className="px-4 py-4 font-bold text-lg text-green-900 dark:text-green-200">
                        👉 TOTAL PACKAGING & HANDLING COST / KG
                      </td>
                      <td className="px-4 py-4 text-right font-bold text-lg text-green-900 dark:text-green-200">
                        ₹{results.totalPackagingHandlingCost.toFixed(2)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Summary Box */}
              <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950 rounded-lg p-6 border-2 border-green-300 dark:border-green-700">
                <h3 className="text-lg font-bold text-green-900 dark:text-green-200 mb-3">
                  📊 Final Summary
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                      Product Name
                    </p>
                    <p className="text-xl font-bold text-slate-900 dark:text-white">
                      {inputs.productName || "Not specified"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                      Total Cost per Kg
                    </p>
                    <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                      ₹{results.totalPackagingHandlingCost.toFixed(2)}/Kg
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </>
    </Layout>
  );
}
