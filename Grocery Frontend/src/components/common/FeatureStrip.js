import { Truck, Clock, Shield, Headphones } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLocalization } from '../../context/LocalizationContext';

const FeatureStrip = () => {
  const { t } = useTranslation();
  const { formatCurrency } = useLocalization();

  const features = [
    {
      icon: Truck,
      title: t('features.freeDelivery'),
      description: t('features.freeDeliveryDesc', { amount: formatCurrency(499) }),
    },
    {
      icon: Clock,
      title: t('features.expressDelivery'),
      description: t('features.expressDeliveryDesc'),
    },
    {
      icon: Shield,
      title: t('features.securePayment'),
      description: t('features.securePaymentDesc'),
    },
    {
      icon: Headphones,
      title: t('features.support'),
      description: t('features.supportDesc'),
    },
  ];

  return (
    <div className="py-6 px-4 bg-accent/50 rounded-2xl">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {features.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-card transition-colors"
          >
            <div className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Icon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground">{title}</h4>
              <p className="text-xs text-muted-foreground">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureStrip;