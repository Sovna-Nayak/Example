import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from '../hooks/use-toast';

const ShippingCalculator = () => {
  const [formData, setFormData] = useState({
    shippingMethod: 'surface',
    status: 'forward',
    originPincode: '',
    destinationPincode: '',
    codAmount: '',
    paymentMode: 'cod',
    shipmentType: 'b2c',
    invoiceAmount: '',
    weight: '',
    weightUnit: 'g',
    length: '',
    breadth: '',
    height: '',
    count: '1'
  });

  const [calculatedPrice, setCalculatedPrice] = useState(null);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const calculatePrice = (e) => {
    e.preventDefault();
    
    // Mock calculation logic
    const weight = parseFloat(formData.weight) || 0;
    const convertedWeight = formData.weightUnit === 'kg' ? weight * 1000 : weight;
    const basePrice = formData.shippingMethod === 'express' ? 100 : 50;
    const weightCharge = (convertedWeight / 100) * 5;
    const codCharge = formData.paymentMode === 'cod' ? 30 : 0;
    const total = (basePrice + weightCharge + codCharge) * parseInt(formData.count || 1);

    setCalculatedPrice(total.toFixed(2));
    toast({
      title: 'Price Calculated',
      description: `Estimated shipping cost: ₹${total.toFixed(2)}`
    });
  };

  return (
    <section id="pricing" className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-4 text-slate-900">
          Calculate Your Shipping Price
        </h2>
        <Card className="shadow-xl border-0">
          <CardContent className="p-8">
            <form onSubmit={calculatePrice} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="shippingMethod">Shipping Method</Label>
                  <Select
                    value={formData.shippingMethod}
                    onValueChange={(value) => handleInputChange('shippingMethod', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="surface">Surface</SelectItem>
                      <SelectItem value="express">Express</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => handleInputChange('status', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="forward">Forward</SelectItem>
                      <SelectItem value="rto">RTO</SelectItem>
                      <SelectItem value="reverse">Reverse</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="originPincode">Origin Pincode</Label>
                  <Input
                    id="originPincode"
                    placeholder="Enter origin pincode"
                    value={formData.originPincode}
                    onChange={(e) => handleInputChange('originPincode', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="destinationPincode">Destination Pincode</Label>
                  <Input
                    id="destinationPincode"
                    placeholder="Enter destination pincode"
                    value={formData.destinationPincode}
                    onChange={(e) => handleInputChange('destinationPincode', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="paymentMode">Payment Mode</Label>
                  <Select
                    value={formData.paymentMode}
                    onValueChange={(value) => handleInputChange('paymentMode', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cod">COD</SelectItem>
                      <SelectItem value="prepaid">Prepaid</SelectItem>
                      <SelectItem value="pickup">Pickup</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="shipmentType">Shipment Type</Label>
                  <Select
                    value={formData.shipmentType}
                    onValueChange={(value) => handleInputChange('shipmentType', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="b2c">B2C</SelectItem>
                      <SelectItem value="b2b">B2B</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="weight">Weight</Label>
                  <div className="flex gap-2">
                    <Input
                      id="weight"
                      type="number"
                      placeholder="Weight"
                      value={formData.weight}
                      onChange={(e) => handleInputChange('weight', e.target.value)}
                      className="flex-1"
                    />
                    <Select
                      value={formData.weightUnit}
                      onValueChange={(value) => handleInputChange('weightUnit', value)}
                    >
                      <SelectTrigger className="w-20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="g">g</SelectItem>
                        <SelectItem value="kg">kg</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="count">Count</Label>
                  <Input
                    id="count"
                    type="number"
                    placeholder="Number of boxes"
                    value={formData.count}
                    onChange={(e) => handleInputChange('count', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="length">Length (cm)</Label>
                  <Input
                    id="length"
                    type="number"
                    placeholder="Length"
                    value={formData.length}
                    onChange={(e) => handleInputChange('length', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="breadth">Breadth (cm)</Label>
                  <Input
                    id="breadth"
                    type="number"
                    placeholder="Breadth"
                    value={formData.breadth}
                    onChange={(e) => handleInputChange('breadth', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    placeholder="Height"
                    value={formData.height}
                    onChange={(e) => handleInputChange('height', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="invoiceAmount">Invoice Amount</Label>
                  <Input
                    id="invoiceAmount"
                    type="number"
                    placeholder="Invoice amount"
                    value={formData.invoiceAmount}
                    onChange={(e) => handleInputChange('invoiceAmount', e.target.value)}
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  type="submit"
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-6 text-lg"
                >
                  Submit and Compare
                </Button>
              </div>

              {calculatedPrice && (
                <div className="mt-6 p-6 bg-emerald-50 rounded-lg border-2 border-emerald-200">
                  <div className="text-center">
                    <p className="text-lg text-slate-700 mb-2">Estimated Shipping Cost</p>
                    <p className="text-4xl font-bold text-emerald-600">₹{calculatedPrice}</p>
                  </div>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ShippingCalculator;