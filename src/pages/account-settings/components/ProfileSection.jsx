import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ProfileSection = ({ user, onUpdateProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    faithBackground: user?.faithBackground || '',
    denomination: user?.denomination || ''
  });
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const faithBackgroundOptions = [
    { value: '', label: 'Select faith background' },
    { value: 'christian', label: 'Christian' },
    { value: 'catholic', label: 'Catholic' },
    { value: 'protestant', label: 'Protestant' },
    { value: 'evangelical', label: 'Evangelical' },
    { value: 'orthodox', label: 'Orthodox' },
    { value: 'other', label: 'Other' }
  ];

  const denominationOptions = [
    { value: '', label: 'Select denomination (optional)' },
    { value: 'baptist', label: 'Baptist' },
    { value: 'methodist', label: 'Methodist' },
    { value: 'lutheran', label: 'Lutheran' },
    { value: 'presbyterian', label: 'Presbyterian' },
    { value: 'pentecostal', label: 'Pentecostal' },
    { value: 'nondenominational', label: 'Non-denominational' },
    { value: 'other', label: 'Other' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData?.name?.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      onUpdateProfile?.(formData);
      setIsEditing(false);
    } catch (error) {
      setErrors({ submit: 'Failed to update profile. Please try again.' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      faithBackground: user?.faithBackground || '',
      denomination: user?.denomination || ''
    });
    setErrors({});
    setIsEditing(false);
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name="User" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h2 className="font-heading font-semibold text-lg text-foreground">Profile Information</h2>
            <p className="text-sm text-muted-foreground">Manage your personal details</p>
          </div>
        </div>
        {!isEditing && (
          <Button
            variant="outline"
            size="sm"
            iconName="Edit2"
            iconPosition="left"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </Button>
        )}
      </div>
      <div className="p-6">
        {!isEditing ? (
          <div className="space-y-4">
            <div className="flex items-start gap-4 pb-4 border-b border-border">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon name="User" size={32} color="var(--color-primary)" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-1">
                  {user?.name || 'User Name'}
                </h3>
                <p className="text-muted-foreground">{user?.email || 'user@example.com'}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground block mb-1">
                  Faith Background
                </label>
                <p className="text-foreground">
                  {faithBackgroundOptions?.find(opt => opt?.value === user?.faithBackground)?.label || 'Not specified'}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground block mb-1">
                  Denomination
                </label>
                <p className="text-foreground">
                  {denominationOptions?.find(opt => opt?.value === user?.denomination)?.label || 'Not specified'}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              name="name"
              value={formData?.name}
              onChange={handleInputChange}
              error={errors?.name}
              required
              placeholder="Enter your full name"
            />

            <Input
              label="Email Address"
              type="email"
              name="email"
              value={formData?.email}
              onChange={handleInputChange}
              error={errors?.email}
              required
              placeholder="your.email@example.com"
              description="We'll send important updates to this email"
            />

            <Select
              label="Faith Background"
              options={faithBackgroundOptions}
              value={formData?.faithBackground}
              onChange={(value) => handleSelectChange('faithBackground', value)}
              description="Help us personalize your spiritual guidance"
            />

            <Select
              label="Denomination"
              options={denominationOptions}
              value={formData?.denomination}
              onChange={(value) => handleSelectChange('denomination', value)}
              description="Optional: Helps tailor biblical references"
            />

            {errors?.submit && (
              <div className="bg-error/10 border border-error/20 rounded-lg p-4 flex items-start gap-3">
                <Icon name="AlertCircle" size={20} color="var(--color-error)" className="flex-shrink-0 mt-0.5" />
                <p className="text-sm text-error">{errors?.submit}</p>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={handleCancel}
                disabled={isSaving}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="default"
                onClick={handleSave}
                loading={isSaving}
                iconName="Save"
                iconPosition="left"
                className="flex-1"
              >
                Save Changes
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileSection;