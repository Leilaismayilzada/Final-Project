import {
  CheckCircle,
  CircleDot,
  Truck,
  PackageCheck,
  Clock,
} from 'lucide-react';

interface Step {
  label: string;
  value: string;
  icon: React.ReactNode;
}

const steps: Step[] = [
  { label: 'New Order', value: 'new', icon: <Clock className="w-5 h-5" /> },
  {
    label: 'Confirmed',
    value: 'confirmed',
    icon: <CheckCircle className="w-5 h-5" />,
  },
  { label: 'Shipped', value: 'shipped', icon: <Truck className="w-5 h-5" /> },
  {
    label: 'Delivered',
    value: 'delivered',
    icon: <PackageCheck className="w-5 h-5" />,
  },
];

export const OrderTracker = ({ currentStatus }: { currentStatus: string }) => {
  const currentIndex = steps.findIndex((step) => step.value === currentStatus);

  return (
    <div className="flex flex-col gap-4 py-6">
      {steps.map((step, index) => {
        const isActive = index <= currentIndex;

        return (
          <div key={step.value} className="flex items-center gap-4">
            <div
              className={`w-8 h-8 flex items-center justify-center rounded-full border-2 transition-all duration-300 ${
                isActive
                  ? 'bg-violet-600 border-violet-600 text-white'
                  : 'border-gray-300 text-gray-400'
              }`}
            >
              {step.icon}
            </div>
            <p
              className={`text-sm transition-colors ${
                isActive ? 'text-black font-medium' : 'text-gray-400'
              }`}
            >
              {step.label}
            </p>
          </div>
        );
      })}
    </div>
  );
};
