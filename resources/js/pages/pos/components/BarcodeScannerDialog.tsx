import { useRef, useState } from "react";
import { BarcodeScanner } from "react-barcode-scanner";
import "react-barcode-scanner/polyfill";
import { AlertCircle, ScanBarcode } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import type { CartItem, Product } from "./types";

interface BarcodeScannerDialogProps {
    products: Product[];
    cart: CartItem[];
    onAddToCart: (product: Product) => void;
}

export function BarcodeScannerDialog({
    products,
    cart,
    onAddToCart,
}: BarcodeScannerDialogProps) {
    const [open, setOpen] = useState(false);
    const [scanMessage, setScanMessage] = useState<string | null>(null);
    const [scannerKey, setScannerKey] = useState(0);
    const hasHandledScan = useRef(false);

    const handleOpenChange = (nextOpen: boolean) => {
        setOpen(nextOpen);

        if (nextOpen) {
            hasHandledScan.current = false;
            setScanMessage(null);
        }
    };

    const handleCapture = (barcodes: { rawValue: string }[]) => {
        if (hasHandledScan.current) {
            return;
        }

        const barcode = barcodes
            .map((detectedBarcode) => detectedBarcode.rawValue.trim())
            .find((value) => value.length > 0);

        if (!barcode) {
            return;
        }

        hasHandledScan.current = true;

        const product = products.find(
            (entry) => entry.sku.trim().toLowerCase() === barcode.toLowerCase(),
        );

        if (!product) {
            setScanMessage(`No product matches barcode "${barcode}".`);

            return;
        }

        const cartItem = cart.find((item) => item.id === product.id);

        if (product.stock <= 0) {
            setScanMessage(`${product.name} is out of stock.`);

            return;
        }

        if (cartItem && cartItem.qty >= product.stock) {
            setScanMessage(`${product.name} is already at its stock limit.`);

            return;
        }

        onAddToCart(product);
        setOpen(false);
    };

    const retryScan = () => {
        hasHandledScan.current = false;
        setScanMessage(null);
        setScannerKey((key) => key + 1);
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-label="Scan product barcode"
                >
                    <ScanBarcode />
                    <span className="hidden sm:inline">Scan barcode</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-xl">
                <DialogHeader>
                    <DialogTitle>Scan product barcode</DialogTitle>
                    <DialogDescription>
                        Point your camera at a product barcode to add it to the
                        current order.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-3">
                    <div className="aspect-video overflow-hidden rounded-md bg-muted">
                        {open && (
                            <BarcodeScanner
                                key={scannerKey}
                                className="h-full w-full"
                                trackConstraints={{
                                    facingMode: { ideal: "environment" },
                                }}
                                options={{
                                    formats: [
                                        "ean_13",
                                        "ean_8",
                                        "upc_a",
                                        "upc_e",
                                        "code_128",
                                        "code_39",
                                        "code_93",
                                    ],
                                }}
                                onCapture={handleCapture}
                                onCameraError={(error) => {
                                    setScanMessage(error.message);
                                }}
                                onScanError={(error) => {
                                    setScanMessage(error.message);
                                }}
                            />
                        )}
                    </div>
                    {scanMessage && (
                        <Alert variant="destructive">
                            <AlertCircle />
                            <AlertDescription>{scanMessage}</AlertDescription>
                        </Alert>
                    )}
                    {scanMessage && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={retryScan}
                        >
                            Scan again
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
