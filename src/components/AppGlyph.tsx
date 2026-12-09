import { BookOpen, BookOpenText, Smartphone, Coins, ShoppingBag, Flame, Timer, Compass, HeartHandshake, Settings, Palette, Sparkles, MessageCircle, UsersRound, Clapperboard, Images, Gamepad2, Hourglass, Orbit, CupSoda, CookingPot, Feather, Shapes } from 'lucide-react';
const glyphs = { BookOpen, BookOpenText, Smartphone, Coins, ShoppingBag, Flame, Timer, Compass, HeartHandshake, Settings, Palette, Sparkles, MessageCircle, UsersRound, Clapperboard, Images, Gamepad2, Hourglass, Orbit, CupSoda, CookingPot, Feather, Shapes };
export function AppGlyph({ name, className }: { name: string; className?: string }) {
  if (name === 'AO3') return <img src={`${import.meta.env?.BASE_URL || '/'}ao3-logo.png`} className={className} alt="" style={{ objectFit: 'contain' }}/>;
  const Glyph = glyphs[name as keyof typeof glyphs] || Shapes;
  return <Glyph className={className} aria-hidden="true"/>;
}
