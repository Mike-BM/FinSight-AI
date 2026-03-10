import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { AppLayout } from '@/components/layouts/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { updateProfile } from '@/db/api';
import { useTranslation } from '@/lib/i18n';
import type { Language } from '@/lib/i18n';
import { toast } from 'sonner';

export default function SettingsPage() {
  const { profile, refreshProfile } = useAuth();
  const [name, setName] = useState('');
  const [language, setLanguage] = useState<Language>('en');
  const [loading, setLoading] = useState(false);
  const t = useTranslation(profile?.language || 'en');

  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setLanguage(profile.language);
    }
  }, [profile]);

  const handleSave = async () => {
    if (!profile) return;
    setLoading(true);

    try {
      const success = await updateProfile(profile.id, { name, language });
      if (success) {
        await refreshProfile();
        toast.success(t.profile_updated);
      } else {
        toast.error(t.error);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error(t.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-3xl font-bold">{t.settings_title}</h1>
          <p className="text-muted-foreground">Manage your account settings</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t.profile}</CardTitle>
            <CardDescription>Update your personal information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">{t.name}</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">{t.phone_number}</Label>
              <Input id="phone" value={profile?.phone || 'Not provided'} disabled />
              <p className="text-xs text-muted-foreground">Phone number is optional</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="language">{t.language}</Label>
              <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
                <SelectTrigger id="language">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="sw">Swahili</SelectItem>
                  <SelectItem value="fr">French</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={handleSave} disabled={loading}>
              {loading ? t.loading : t.save}
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
