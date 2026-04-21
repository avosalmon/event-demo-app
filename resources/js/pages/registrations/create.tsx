import { Form, Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';

export default function RegistrationsCreate() {
    return (
        <>
            <Head title="参加登録 - Laravel Live Japan 2026" />

            <div className="min-h-screen bg-background text-foreground">
                <section className="border-b">
                    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-16 md:py-20">
                        <Button
                            asChild
                            variant="ghost"
                            size="sm"
                            className="-ml-3 w-fit text-muted-foreground"
                        >
                            <Link href="/">
                                <ArrowLeft className="size-4" />
                                イベントページに戻る
                            </Link>
                        </Button>

                        <div className="flex flex-col gap-3">
                            <h1 className="text-3xl leading-snug font-bold md:text-5xl">
                                Laravel Live Japan 2026 に参加する
                            </h1>
                            <p className="text-base text-foreground/80 md:text-lg">
                                以下のフォームから参加登録を行なってください。
                            </p>
                        </div>
                    </div>
                </section>

                <section>
                    <div className="mx-auto max-w-2xl px-6 py-16 md:py-20">
                        <Card className="rounded-2xl py-0">
                            <CardContent className="p-6 md:p-10">
                                <Form
                                    method="post"
                                    action="/registrations"
                                    resetOnSuccess
                                    disableWhileProcessing
                                    className="flex flex-col gap-6"
                                >
                                    {({ processing, errors }) => (
                                        <>
                                            <div className="grid gap-2">
                                                <Label htmlFor="name">
                                                    お名前
                                                    <span className="ml-1 text-destructive">
                                                        *
                                                    </span>
                                                </Label>
                                                <Input
                                                    id="name"
                                                    name="name"
                                                    type="text"
                                                    required
                                                    autoFocus
                                                    autoComplete="name"
                                                    placeholder="山田 太郎"
                                                />
                                                <InputError
                                                    message={errors.name}
                                                />
                                            </div>

                                            <div className="grid gap-2">
                                                <Label htmlFor="email">
                                                    メールアドレス
                                                    <span className="ml-1 text-destructive">
                                                        *
                                                    </span>
                                                </Label>
                                                <Input
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    required
                                                    autoComplete="email"
                                                    placeholder="taro@example.com"
                                                />
                                                <InputError
                                                    message={errors.email}
                                                />
                                            </div>

                                            <div className="grid gap-2">
                                                <Label htmlFor="message">
                                                    メッセージ
                                                    <span className="ml-1 font-normal text-muted-foreground">
                                                        （任意）
                                                    </span>
                                                </Label>
                                                <Textarea
                                                    id="message"
                                                    name="message"
                                                    rows={4}
                                                    placeholder="意気込みやリクエストがあれば教えてください。"
                                                />
                                                <InputError
                                                    message={errors.message}
                                                />
                                            </div>

                                            <div className="flex items-center justify-between gap-4 pt-2">
                                                <Button
                                                    asChild
                                                    variant="ghost"
                                                    size="sm"
                                                    className="text-muted-foreground"
                                                >
                                                    <Link href="/">
                                                        キャンセル
                                                    </Link>
                                                </Button>
                                                <Button
                                                    type="submit"
                                                    size="lg"
                                                    disabled={processing}
                                                >
                                                    {processing && <Spinner />}
                                                    {processing
                                                        ? '送信中…'
                                                        : '登録する'}
                                                </Button>
                                            </div>
                                        </>
                                    )}
                                </Form>
                            </CardContent>
                        </Card>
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
