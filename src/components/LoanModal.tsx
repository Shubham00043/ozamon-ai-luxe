import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CreditCard, Check, Calculator } from 'lucide-react';

interface LoanModalProps {
  isOpen: boolean;
  onClose: () => void;
  productPrice: number;
  productName: string;
}

const LoanModal: React.FC<LoanModalProps> = ({
  isOpen,
  onClose,
  productPrice,
  productName
}) => {
  const [loanAmount, setLoanAmount] = useState(productPrice);
  const [tenure, setTenure] = useState(12);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [step, setStep] = useState(1);

  const interestRate = 12; // 12% annual
  const processingFee = Math.round(loanAmount * 0.02); // 2% processing fee
  const monthlyEMI = Math.round((loanAmount * (interestRate/100/12) * Math.pow(1 + interestRate/100/12, tenure)) / (Math.pow(1 + interestRate/100/12, tenure) - 1));
  const totalAmount = monthlyEMI * tenure;

  const handleEligibilityCheck = () => {
    if (phoneNumber && panNumber) {
      setStep(2);
    }
  };

  const handleLoanApproval = () => {
    setStep(3);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-teal-700">
            <CreditCard className="h-5 w-5" />
            Instant Loan Application
          </DialogTitle>
          <DialogDescription>
            Get instant financing for your premium eyewear purchase
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {step === 1 && (
            <>
              {/* Product Info */}
              <Card className="bg-teal-50 border-teal-200">
                <CardContent className="p-4">
                  <h4 className="font-medium text-teal-900">{productName}</h4>
                  <p className="text-2xl font-bold text-teal-700">₹{productPrice.toLocaleString()}</p>
                </CardContent>
              </Card>

              {/* Loan Calculator */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="loan-amount">Loan Amount</Label>
                  <Input
                    id="loan-amount"
                    type="number"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="text-lg font-semibold"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tenure">Tenure (months)</Label>
                  <select
                    id="tenure"
                    value={tenure}
                    onChange={(e) => setTenure(Number(e.target.value))}
                    className="w-full p-2 border border-input rounded-md bg-background"
                  >
                    <option value={6}>6 months</option>
                    <option value={12}>12 months</option>
                    <option value={18}>18 months</option>
                    <option value={24}>24 months</option>
                  </select>
                </div>

                {/* EMI Breakdown */}
                <Card className="bg-gradient-to-r from-teal-50 to-gold-50 border-teal-200">
                  <CardContent className="p-4 space-y-2">
                    <div className="flex justify-between">
                      <span>Monthly EMI</span>
                      <span className="font-bold text-teal-700">₹{monthlyEMI.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Interest Rate</span>
                      <span>{interestRate}% p.a.</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Processing Fee</span>
                      <span>₹{processingFee.toLocaleString()}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span>Total Amount</span>
                      <span>₹{totalAmount.toLocaleString()}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Personal Details */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Mobile Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter 10-digit mobile number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pan">PAN Number</Label>
                  <Input
                    id="pan"
                    type="text"
                    placeholder="Enter PAN number"
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                  />
                </div>
              </div>

              <Button
                onClick={handleEligibilityCheck}
                variant="premium"
                className="w-full"
                disabled={!phoneNumber || !panNumber}
              >
                <Calculator className="h-4 w-4 mr-2" />
                Check Eligibility
              </Button>
            </>
          )}

          {step === 2 && (
            <div className="text-center space-y-6 py-8">
              <div className="animate-pulse">
                <div className="h-16 w-16 bg-gradient-primary rounded-full mx-auto flex items-center justify-center">
                  <Calculator className="h-8 w-8 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-teal-700">Processing Your Application</h3>
                <p className="text-muted-foreground">Checking your eligibility with our partner banks...</p>
              </div>
              
              <div className="bg-teal-50 p-4 rounded-lg">
                <p className="text-sm text-teal-700">This usually takes 10-15 seconds</p>
              </div>

              <Button
                onClick={handleLoanApproval}
                variant="premium"
                className="w-full"
              >
                Continue (Demo)
              </Button>
            </div>
          )}

          {step === 3 && (
            <div className="text-center space-y-6 py-8">
              <div className="h-16 w-16 bg-green-100 rounded-full mx-auto flex items-center justify-center">
                <Check className="h-8 w-8 text-green-600" />
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-green-700">Loan Approved!</h3>
                <p className="text-muted-foreground">Your loan application has been pre-approved</p>
              </div>

              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Approved Amount</span>
                    <span className="font-bold text-green-700">₹{loanAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Monthly EMI</span>
                    <span className="font-bold text-green-700">₹{monthlyEMI.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tenure</span>
                    <span>{tenure} months</span>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-2">
                <Button variant="premium" className="w-full">
                  Proceed to Checkout with Loan
                </Button>
                <Button variant="outline" onClick={onClose} className="w-full">
                  Continue Shopping
                </Button>
              </div>

              <p className="text-xs text-muted-foreground">
                Final approval subject to KYC verification and document submission
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LoanModal;