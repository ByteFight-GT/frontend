'use client';

import React, { useRef, useState, useCallback } from 'react';
import { Range } from 'react-range';
import {
	Button,
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from '@/components';
import { Image as ImageIcon, Upload, X } from 'lucide-react';

interface ProfilePictureDialogProps {
	isOpen: boolean;
	onClose: () => void;
	onSave: (croppedImageBlob: Blob) => void;
}

const CROP_SIZE = 280;
const RADIUS = CROP_SIZE / 2;

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.01;
// Wheel deltas vary wildly between devices, so they get clamped before being
// turned into a multiplicative zoom factor.
const MAX_WHEEL_DELTA = 100;
const WHEEL_SENSITIVITY = 0.002;

// The exported avatar tracks how many source pixels the crop actually covers,
// so small images aren't upscaled and huge ones don't produce huge blobs.
const MIN_OUTPUT_SIZE = 64;
const MAX_OUTPUT_SIZE = 512;

/**
 * The crop view: the image is laid out at its "cover" size (so zoom 1 exactly
 * fills the crop area) and then positioned with a single
 * `translate(offsetX, offsetY) scale(scale)` transform, origin top-left.
 */
interface CropView {
	scale: number;
	offsetX: number;
	offsetY: number;
}

const INITIAL_VIEW: CropView = { scale: MIN_ZOOM, offsetX: 0, offsetY: 0 };

const clampScale = (scale: number) =>
	Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, scale));

export function ProfilePictureDialog({
	isOpen,
	onClose,
	onSave,
}: ProfilePictureDialogProps) {
	const [uploadedImage, setUploadedImage] = useState<string | null>(null);
	const [isFileDragging, setIsFileDragging] = useState(false);
	const [naturalSize, setNaturalSize] = useState<{ width: number; height: number } | null>(null);
	const [view, setView] = useState<CropView>(INITIAL_VIEW);
	const [isPanning, setIsPanning] = useState(false);

	const fileInputRef = useRef<HTMLInputElement>(null);
	const imageRef = useRef<HTMLImageElement>(null);
	const cropAreaRef = useRef<HTMLDivElement>(null);
	const panStartRef = useRef({ pointerX: 0, pointerY: 0, offsetX: 0, offsetY: 0 });

	// "Cover" scale: at zoom 1 the smaller dimension exactly spans the crop area,
	// which is what guarantees no blank space can ever show through.
	const baseScale = naturalSize
		? Math.max(CROP_SIZE / naturalSize.width, CROP_SIZE / naturalSize.height)
		: 1;
	const displayWidth = naturalSize ? naturalSize.width * baseScale : CROP_SIZE;
	const displayHeight = naturalSize ? naturalSize.height * baseScale : CROP_SIZE;

	const scaledWidth = displayWidth * view.scale;
	const scaledHeight = displayHeight * view.scale;
	const canPan = scaledWidth - CROP_SIZE > 0.5 || scaledHeight - CROP_SIZE > 0.5;

	/** Keeps the image covering the crop area on both axes. */
	const clampOffsets = useCallback(
		(offsetX: number, offsetY: number, scale: number) => {
			const minX = CROP_SIZE - displayWidth * scale;
			const minY = CROP_SIZE - displayHeight * scale;
			return {
				offsetX: Math.min(0, Math.max(minX, offsetX)),
				offsetY: Math.min(0, Math.max(minY, offsetY)),
			};
		},
		[displayWidth, displayHeight]
	);

	/**
	 * Zooms to `nextScale`, keeping whatever part of the image sits under
	 * `anchor` (crop-area coordinates, defaults to the centre) in place.
	 */
	const zoomTo = useCallback(
		(nextScale: number, anchor?: { x: number; y: number }) => {
			setView((prev) => {
				const scale = clampScale(nextScale);
				const anchorX = anchor?.x ?? RADIUS;
				const anchorY = anchor?.y ?? RADIUS;
				const ratio = scale / prev.scale;
				return {
					scale,
					...clampOffsets(
						anchorX - (anchorX - prev.offsetX) * ratio,
						anchorY - (anchorY - prev.offsetY) * ratio,
						scale
					),
				};
			});
		},
		[clampOffsets]
	);

	const handleImageUpload = useCallback((file: File) => {
		if (!file.type.startsWith('image/')) {
			alert('Please upload a valid image file');
			return;
		}

		const reader = new FileReader();
		reader.onload = (e) => {
			setNaturalSize(null);
			setView(INITIAL_VIEW);
			setUploadedImage(e.target?.result as string);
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
		setIsFileDragging(true);
	};

	const handleDragLeave = () => {
		setIsFileDragging(false);
	};

	const handleDrop = (e: React.DragEvent) => {
		e.preventDefault();
		setIsFileDragging(false);
		const file = e.dataTransfer.files?.[0];
		if (file) {
			handleImageUpload(file);
		}
	};

	// Centre the freshly loaded image in the crop area.
	const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
		const { naturalWidth, naturalHeight } = e.currentTarget;
		if (!naturalWidth || !naturalHeight) return;

		const base = Math.max(CROP_SIZE / naturalWidth, CROP_SIZE / naturalHeight);
		setNaturalSize({ width: naturalWidth, height: naturalHeight });
		setView({
			scale: MIN_ZOOM,
			offsetX: (CROP_SIZE - naturalWidth * base * MIN_ZOOM) / 2,
			offsetY: (CROP_SIZE - naturalHeight * base * MIN_ZOOM) / 2,
		});
	};

	const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
		if (!uploadedImage || !canPan || e.button !== 0) return;
		e.preventDefault();
		e.currentTarget.setPointerCapture(e.pointerId);
		panStartRef.current = {
			pointerX: e.clientX,
			pointerY: e.clientY,
			offsetX: view.offsetX,
			offsetY: view.offsetY,
		};
		setIsPanning(true);
	};

	const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
		if (!isPanning) return;
		const start = panStartRef.current;
		const deltaX = e.clientX - start.pointerX;
		const deltaY = e.clientY - start.pointerY;
		setView((prev) => ({
			...prev,
			...clampOffsets(start.offsetX + deltaX, start.offsetY + deltaY, prev.scale),
		}));
	};

	const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
		if (!isPanning) return;
		if (e.currentTarget.hasPointerCapture(e.pointerId)) {
			e.currentTarget.releasePointerCapture(e.pointerId);
		}
		setIsPanning(false);
	};

	// Wheel zoom, anchored on the cursor. Registered manually because React's
	// synthetic wheel listener is passive and so can't preventDefault the
	// surrounding page scroll.
	React.useEffect(() => {
		const cropArea = cropAreaRef.current;
		if (!cropArea || !uploadedImage) return;

		const handleWheel = (e: WheelEvent) => {
			e.preventDefault();
			const rect = cropArea.getBoundingClientRect();
			const anchorX = e.clientX - rect.left;
			const anchorY = e.clientY - rect.top;
			const delta = Math.max(-MAX_WHEEL_DELTA, Math.min(MAX_WHEEL_DELTA, e.deltaY));

			setView((prev) => {
				const scale = clampScale(prev.scale * Math.exp(-delta * WHEEL_SENSITIVITY));
				const ratio = scale / prev.scale;
				return {
					scale,
					...clampOffsets(
						anchorX - (anchorX - prev.offsetX) * ratio,
						anchorY - (anchorY - prev.offsetY) * ratio,
						scale
					),
				};
			});
		};

		cropArea.addEventListener('wheel', handleWheel, { passive: false });
		return () => cropArea.removeEventListener('wheel', handleWheel);
	}, [uploadedImage, clampOffsets]);

	const handleSave = () => {
		const img = imageRef.current;
		if (!img || !uploadedImage || !naturalSize) return;

		// Map the crop area back onto the source image's own pixel grid.
		const totalScale = baseScale * view.scale;
		const sourceSize = CROP_SIZE / totalScale;
		const sourceX = Math.max(
			0,
			Math.min(naturalSize.width - sourceSize, -view.offsetX / totalScale)
		);
		const sourceY = Math.max(
			0,
			Math.min(naturalSize.height - sourceSize, -view.offsetY / totalScale)
		);

		const outputSize = Math.round(
			Math.max(MIN_OUTPUT_SIZE, Math.min(MAX_OUTPUT_SIZE, sourceSize))
		);

		const canvas = document.createElement('canvas');
		canvas.width = outputSize;
		canvas.height = outputSize;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		ctx.fillStyle = '#000';
		ctx.fillRect(0, 0, outputSize, outputSize);

		ctx.save();
		ctx.beginPath();
		ctx.arc(outputSize / 2, outputSize / 2, outputSize / 2, 0, Math.PI * 2);
		ctx.clip();
		ctx.drawImage(
			img,
			sourceX,
			sourceY,
			sourceSize,
			sourceSize,
			0,
			0,
			outputSize,
			outputSize
		);
		ctx.restore();

		canvas.toBlob((blob) => {
			if (blob) {
				onSave(blob);
				handleClose();
			}
		}, 'image/png');
	};

	const resetImage = () => {
		setUploadedImage(null);
		setNaturalSize(null);
		setView(INITIAL_VIEW);
		setIsPanning(false);
		if (fileInputRef.current) {
			fileInputRef.current.value = '';
		}
	};

	const handleClose = () => {
		resetImage();
		onClose();
	};

	const handleClickUpload = () => {
		if (fileInputRef.current) {
			fileInputRef.current.click();
		}
	};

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
								isFileDragging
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
								Scroll to zoom, drag to reposition
							</div>

							<div
								ref={cropAreaRef}
								onPointerDown={handlePointerDown}
								onPointerMove={handlePointerMove}
								onPointerUp={handlePointerUp}
								onPointerCancel={handlePointerUp}
								className="relative bg-black rounded-lg overflow-hidden border border-border mx-auto"
								style={{
									width: `${CROP_SIZE}px`,
									height: `${CROP_SIZE}px`,
									cursor: canPan ? (isPanning ? 'grabbing' : 'grab') : 'default',
									userSelect: 'none',
									touchAction: 'none',
								}}
							>
								<img
									ref={imageRef}
									src={uploadedImage}
									alt="Preview"
									onLoad={handleImageLoad}
									draggable={false}
									style={{
										position: 'absolute',
										left: 0,
										top: 0,
										width: `${displayWidth}px`,
										height: `${displayHeight}px`,
										maxWidth: 'none',
										transformOrigin: '0 0',
										transform: `translate(${view.offsetX}px, ${view.offsetY}px) scale(${view.scale})`,
										visibility: naturalSize ? 'visible' : 'hidden',
									}}
								/>

								{/* Dims everything outside the circle and draws its outline. */}
								<div
									className="absolute inset-0 rounded-full pointer-events-none"
									style={{
										boxShadow: `inset 0 0 0 2px rgba(255,255,255,0.5), 0 0 0 ${CROP_SIZE}px rgba(0,0,0,0.55)`,
									}}
								/>
							</div>

							<div
								className="flex items-center gap-3 mx-auto"
								style={{ width: `${CROP_SIZE}px` }}
							>
								<ImageIcon className="w-3.5 h-3.5 shrink-0 text-muted-foreground" />
								<Range
									min={MIN_ZOOM}
									max={MAX_ZOOM}
									step={ZOOM_STEP}
									values={[clampScale(view.scale)]}
									onChange={(values) => zoomTo(values[0])}
									renderTrack={({ props, children }) => {
										// react-range hands back a `key` that its types don't declare.
										const { key, ...rest } = props as typeof props & { key?: React.Key };
										return (
											<div
												key={key}
												{...rest}
												className="h-1.5 w-full rounded-full bg-secondary border border-border"
											>
												{children}
											</div>
										);
									}}
									renderThumb={({ props }) => {
										const { key, ...rest } = props as typeof props & { key?: React.Key };
										return (
											<div
												key={key}
												{...rest}
												aria-label="Zoom"
												className="h-4 w-4 rounded-full bg-primary border border-border focus:outline-none"
											/>
										);
									}}
								/>
								<ImageIcon className="w-5 h-5 shrink-0 text-muted-foreground" />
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
									onClick={resetImage}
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
