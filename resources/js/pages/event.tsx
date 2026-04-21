import { Head, Link } from '@inertiajs/react';
import {
    Bird,
    Cake,
    CalendarDays,
    Cat,
    Cherry,
    Cookie,
    Dog,
    Flower,
    Flower2,
    Heart,
    IceCream,
    MapPin,
    Pizza,
    Rabbit,
    Smile,
    Sparkles,
    Squirrel,
    Star,
    Turtle,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface Registration {
    id: number;
    name: string;
    message?: string | null;
}

const icons: { icon: LucideIcon; color: string }[] = [
    { icon: Cat, color: 'text-orange-500' },
    { icon: Dog, color: 'text-amber-600' },
    { icon: Rabbit, color: 'text-pink-400' },
    { icon: Bird, color: 'text-sky-500' },
    { icon: Squirrel, color: 'text-amber-700' },
    { icon: Turtle, color: 'text-emerald-500' },
    { icon: Sparkles, color: 'text-yellow-400' },
    { icon: Heart, color: 'text-rose-500' },
    { icon: Star, color: 'text-yellow-500' },
    { icon: Smile, color: 'text-amber-400' },
    { icon: IceCream, color: 'text-pink-300' },
    { icon: Cookie, color: 'text-amber-500' },
    { icon: Cake, color: 'text-fuchsia-400' },
    { icon: Flower, color: 'text-pink-500' },
    { icon: Flower2, color: 'text-violet-400' },
    { icon: Pizza, color: 'text-red-500' },
    { icon: Cherry, color: 'text-red-400' },
];

function pickIcon(id: number) {
    return icons[id % icons.length];
}

export default function Event({
    registrations = [],
}: {
    registrations: Registration[];
}) {
    return (
        <>
            <Head title="Laravel Live Japan 2026" />

            <div className="min-h-screen bg-background text-foreground">
                <section className="border-b">
                    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-20 md:py-28">
                        <Badge
                            variant="secondary"
                            className="px-2.5 py-1 text-sm"
                        >
                            初心者歓迎
                        </Badge>

                        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
                            Laravel Live Japan 2026
                        </h1>

                        <p className="text-xl text-foreground/80 md:text-2xl">
                            日本で初開催される公式のLaravelコミュニティカンファレンス。
                            <br />
                            日本と世界の開発者が共に学び、つながり、共につくる2日間。
                        </p>

                        <div className="flex flex-col gap-3 text-base text-muted-foreground sm:flex-row sm:gap-8">
                            <div className="flex items-center gap-2">
                                <CalendarDays className="size-5" />
                                <span>2026年5月26日〜27日</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="size-5" />
                                <span>東京・立川ステージガーデン</span>
                            </div>
                        </div>

                        <div className="pt-2">
                            <Button asChild size="lg" className="text-base">
                                <Link href="/registrations">
                                    参加登録はこちら
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                <section>
                    <div className="mx-auto max-w-5xl px-6 py-20 md:py-24">
                        <div className="mb-12 flex flex-col gap-3">
                            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                                参加者一覧
                            </h2>
                            {registrations.length > 0 && (
                                <p className="text-muted-foreground md:text-lg">
                                    すでに{registrations.length}
                                    名の方が参加登録しています。
                                </p>
                            )}
                        </div>

                        {registrations.length === 0 ? (
                            <Card className="border-dashed bg-muted/40 py-16 shadow-none">
                                <CardContent className="text-center">
                                    <p className="text-base text-muted-foreground">
                                        まだ参加者はいません。
                                    </p>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        最初の参加者になりましょう！
                                    </p>
                                </CardContent>
                            </Card>
                        ) : (
                            <div className="grid gap-4 sm:grid-cols-2">
                                {registrations.map((registration) => {
                                    const { icon: Icon, color } = pickIcon(
                                        registration.id,
                                    );

                                    return (
                                        <Card
                                            key={registration.id}
                                            className="gap-3 py-6"
                                        >
                                            <CardHeader>
                                                <CardTitle className="flex items-center gap-2 text-lg">
                                                    <Icon
                                                        className={cn(
                                                            'size-5 shrink-0',
                                                            color,
                                                        )}
                                                        aria-hidden
                                                    />
                                                    <span>
                                                        {registration.name}
                                                    </span>
                                                </CardTitle>
                                            </CardHeader>
                                            {registration.message && (
                                                <CardContent>
                                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                                        「{registration.message}
                                                        」
                                                    </p>
                                                </CardContent>
                                            )}
                                        </Card>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </section>

                <footer className="border-t">
                    <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm text-muted-foreground">
                        © 2026 Laravel Live Japan
                    </div>
                </footer>
            </div>
        </>
    );
}
