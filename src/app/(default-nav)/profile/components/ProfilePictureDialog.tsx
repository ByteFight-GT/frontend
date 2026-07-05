'use client';

import React, { useRef, useState, useCallback } from 'react';
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Upload, X } from 'lucide-react';

interface ProfilePictureDialogProps {
	isOpen: boolean;
	onClose: () => void;
	onSave: (croppedImageBlob: Blob) => void;
}

const CROP_SIZE = 280;
const RADIUS = CROP_SIZE / 2;

export function ProfilePictureDialog({
	isOpen,
	onClose,
	onSave,
}: ProfilePictureDialogProps) {
	const [uploadedImage, setUploadedImage] = useState<string | null>(null);
	const [isDragging, setIsDragging] = useState(false);
	const [imageScale, setImageScale] = useState(1);
	const [isResizing, setIsResizing] = useState(false);
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const fileInputRef = useRef<HTMLInputElement>(null);
	const imageRef = useRef<HTMLImageElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);
	const dragStartRef = useRef({ x: 0, y: 0, scale: 0 });

	const handleImageUpload = useCallback((file: File) => {
		if (!file.type.startsWith('image/')) {
			alert('Please upload a valid image file');
			return;
		}

		const reader = new FileReader();
		reader.onload = (e) => {
			setUploadedImage(e.target?.result as string);
			setImageScale(1);
		};
		reader.readAsDataURL(file);
	}, []);

	const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (file) {
			handleImageUpload(file);
		}
	};

	const handleDragOver = (e: React.DragEvent) => {
		e.preventDefault();
		setIsDragging(true);
	};

	const handleDragLeave = () => {
		setIsDragging(false);
	};

	const handleDrop = (e: React.DragEvent) => {
		e.preventDefault();
		setIsDragging(false);
		const file = e.dataTransfer.files?.[0];
		if (file) {
			handleImageUpload(file);
		}
	};

	const handleCircleMouseDown = (e: React.MouseEvent) => {
		if (!uploadedImage) return;
		e.preventDefault();
		setIsResizing(true);
		dragStartRef.current = {
			x: e.clientX,
			y: e.clientY,
			scale: imageScale,
		};
	};

	const handleMouseMove = useCallback(
		(e: MouseEvent) => {
			if (!isResizing) return;

			const deltaX = e.clientX - dragStartRef.current.x;
			const newScale = Math.max(0.5, Math.min(3, dragStartRef.current.scale + deltaX * 0.01));
			setImageScale(newScale);
		},
		[isResizing]
	);

	const handleMouseUp = () => {
		setIsResizing(false);
	};

	React.useEffect(() => {
		if (isResizing) {
			window.addEventListener('mousemove', handleMouseMove);
			window.addEventListener('mouseup', handleMouseUp);
			return () => {
				window.removeEventListener('mousemove', handleMouseMove);
				window.removeEventListener('mouseup', handleMouseUp);
			};
		}
	}, [isResizing, handleMouseMove]);

	const drawCroppedImage = useCallback(() => {
		if (!canvasRef.current || !imageRef.current || !uploadedImage) return;

		const canvas = canvasRef.current;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const img = imageRef.current;
		canvas.width = CROP_SIZE;
		canvas.height = CROP_SIZE;

		ctx.fillStyle = '#000';
		ctx.fillRect(0, 0, CROP_SIZE, CROP_SIZE);

		ctx.save();
		ctx.beginPath();
		ctx.arc(RADIUS, RADIUS, RADIUS, 0, Math.PI * 2);
		ctx.clip();

		const baseScale = Math.min(
			CROP_SIZE / img.naturalWidth,
			CROP_SIZE / img.naturalHeight
		);
		const scale = imageScale * baseScale;
		const scaledWidth = img.naturalWidth * scale;
		const scaledHeight = img.naturalHeight * scale;
		const x = (CROP_SIZE - scaledWidth) / 2;
		const y = (CROP_SIZE - scaledHeight) / 2;

		ctx.drawImage(img, x, y, scaledWidth, scaledHeight);
		ctx.restore();
	}, [uploadedImage, imageScale]);

	const handleSave = () => {
		if (!canvasRef.current || !uploadedImage) return;

		canvasRef.current.toBlob((blob) => {
			if (blob) {
				onSave(blob);
				handleClose();
			}
		}, 'image/png');
	};

	const handleClose = () => {
		setUploadedImage(null);
		setImageScale(1);
		setIsResizing(false);
		if (fileInputRef.current) {
			fileInputRef.current.value = '';
		}
		onClose();
	};

	const handleClickUpload = () => {
		if (fileInputRef.current) {
			fileInputRef.current.click();
		}
	};

	const handleRemoveImage = () => {
		setUploadedImage(null);
		setImageScale(1);
		if (fileInputRef.current) {
			fileInputRef.current.value = '';
		}
	};

	React.useEffect(() => {
		if (uploadedImage) {
			drawCroppedImage();
		}
	}, [uploadedImage, imageScale, drawCroppedImage]);

	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent className="max-w-md w-full p-0 bg-background border-border">
				<DialogHeader className="px-6 pt-6 pb-0">
					<DialogTitle>Change Profile Picture</DialogTitle>
				</DialogHeader>

				<input
					ref={fileInputRef}
					type="file"
					accept="image/*"
					onChange={handleFileInput}
					className="hidden"
					aria-label="Upload image"
				/>

				<div className="px-6 py-6 space-y-4">
					{!uploadedImage ? (
						<div
							onDragOver={handleDragOver}
							onDragLeave={handleDragLeave}
							onDrop={handleDrop}
							onClick={handleClickUpload}
							className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition ${
								isDragging
									? 'border-primary bg-primary/10'
									: 'border-muted-foreground/30 hover:border-muted-foreground/50'
							}`}
						>
							<Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
							<p className="text-sm font-medium">
								Drag and drop your image here
							</p>
							<p className="text-xs text-muted-foreground mt-1">
								or click to browse
							</p>
						</div>
					) : (
						<div className="space-y-4">
							<div className="text-center text-sm text-muted-foreground">
								Drag the circle edge in/out to scale
							</div>

							<div
								ref={containerRef}
								onMouseDown={handleCircleMouseDown}
								className="relative bg-black rounded-lg overflow-hidden border border-border mx-auto"
								style={{
									width: `${CROP_SIZE}px`,
									height: `${CROP_SIZE}px`,
									cursor: isResizing ? 'grabbing' : 'grab',
									userSelect: 'none',
								}}
							>
								<img
									ref={imageRef}
									src={uploadedImage}
									alt="Preview"
									onLoad={drawCroppedImage}
									className="hidden"
								/>

								<canvas
									ref={canvasRef}
									className="w-full h-full"
									style={{
										display: 'block',
									}}
								/>

								<svg
									className="absolute inset-0 pointer-events-none"
									width={CROP_SIZE}
									height={CROP_SIZE}
								>
									<circle
										cx={RADIUS}
										cy={RADIUS}
										r={RADIUS}
										stroke="white"
										strokeWidth="2"
										fill="none"
										opacity="0.5"
									/>
								</svg>
							</div>

							<div className="flex gap-2">
								<Button
									variant="outline"
									onClick={handleClickUpload}
									className="flex-1"
								>
									<Upload className="w-4 h-4 mr-2" />
									Upload
								</Button>
								<button
									onClick={handleRemoveImage}
									className="p-2 hover:bg-destructive/10 rounded-md transition"
									aria-label="Remove image"
								>
									<X className="w-5 h-5 text-destructive" />
								</button>
							</div>
						</div>
					)}

					<div className="flex gap-2 pt-2">
						<Button
							variant="outline"
							onClick={handleClose}
							className="flex-1"
						>
							Discard
						</Button>
						<Button
							onClick={handleSave}
							disabled={!uploadedImage}
							className="flex-1"
						>
							Save
						</Button>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
}
