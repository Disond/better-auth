"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";

interface ReturnButtonProps {
    href: string;
    label: string;
}

export const ReturnButton = ({ href, label }: ReturnButtonProps) => {
    return (
        <Button size="sm" onClick={() => (window.location.href = href)}>
            <ArrowLeftIcon /> {label}
        </Button>
    );
};
