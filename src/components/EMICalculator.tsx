"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { UpdateInfo, checkForUpdates } from '@/services/update';

function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState<number | null>(100000);
  const [interestRate, setInterestRate] = useState<number | null>(10);
  const [loanTenure, setLoanTenure] = useState<number | null>(36);
  const [emi, setEmi] = useState<number | null>(null);
  const [totalPayable, setTotalPayable] = useState<number | null>(null);
  const [totalInterest, setTotalInterest] = useState<number | null>(null);
  const [updateInfo, setUpdateInfo] = useState<UpdateInfo | null>(null);
  const [installProgress, setInstallProgress] = useState<number | null>(null);

  const calculateEMI = () => {
    if (!loanAmount || !interestRate || !loanTenure) return;

    const monthlyInterestRate = interestRate / 100 / 12;
    const emiValue =
      (loanAmount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, loanTenure)) /
      (Math.pow(1 + monthlyInterestRate, loanTenure) - 1);

    const totalPayment = emiValue * loanTenure;
    const interestPayment = totalPayment - loanAmount;

    setEmi(emiValue);
    setTotalPayable(totalPayment);
    setTotalInterest(interestPayment);
  };

  const handleCheckForUpdates = async () => {
    const update = await checkForUpdates();
    setUpdateInfo(update);
  };

  const handleInstallUpdate = () => {
    // Simulate installation progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setInstallProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setInstallProgress(null);
          alert('Update installed! Please restart the app.');
        }, 500);
      }
    }, 100);
  };

  return (
    <div className="container mx-auto p-4">
      <Card className="max-w-lg mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl">LoanEase EMI Calculator</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="loanAmount">Loan Amount</Label>
            <Input
              type="number"
              id="loanAmount"
              placeholder="Enter loan amount"
              value={loanAmount !== null ? loanAmount.toString() : ''}
              onChange={(e) => setLoanAmount(e.target.value ? parseFloat(e.target.value) : null)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="interestRate">Interest Rate (%)</Label>
            <Input
              type="number"
              id="interestRate"
              placeholder="Enter interest rate"
              value={interestRate !== null ? interestRate.toString() : ''}
              onChange={(e) => setInterestRate(e.target.value ? parseFloat(e.target.value) : null)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="loanTenure">Loan Tenure (Months)</Label>
            <Input
              type="number"
              id="loanTenure"
              placeholder="Enter loan tenure"
              value={loanTenure !== null ? loanTenure.toString() : ''}
              onChange={(e) => setLoanTenure(e.target.value ? parseFloat(e.target.value) : null)}
            />
          </div>
          <Button onClick={calculateEMI} className="bg-primary text-primary-foreground hover:bg-primary/80">
            Calculate EMI
          </Button>
        </CardContent>
      </Card>

      {emi && (
        <Card className="max-w-lg mx-auto mt-4">
          <CardHeader>
            <CardTitle className="text-xl">EMI Details</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label>EMI Amount</Label>
              <div className="text-2xl font-semibold text-accent">₹{emi.toFixed(2)}</div>
            </div>
            <div className="grid gap-2">
              <Label>Total Payable Amount</Label>
              <div>₹{totalPayable?.toFixed(2)}</div>
            </div>
            <div className="grid gap-2">
              <Label>Total Interest Payable</Label>
              <div>₹{totalInterest?.toFixed(2)}</div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-center mt-4">
        <Button onClick={handleCheckForUpdates} variant="outline">Check for Updates</Button>
      </div>

      {updateInfo && (
        <Card className="max-w-lg mx-auto mt-4">
          <CardHeader>
            <CardTitle className="text-xl">Update Available!</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label>New Version</Label>
              <div>{updateInfo.latestVersion}</div>
            </div>
            <Button onClick={handleInstallUpdate} disabled={installProgress !== null}>
              Install Update
            </Button>
            {installProgress !== null && (
              <div className="mt-2">
                <Label>Installing...</Label>
                <Progress value={installProgress} />
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default EMICalculator;
