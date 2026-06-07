import React from "react"

import { cn } from "@/lib/utils";
import { FolderIcon } from "lucide-react";
import { InputLabel } from "./InputLabel";

export interface InputProps extends React.ComponentProps<"input"> {
	dontSelectNumbersOnFocus?: boolean;
	label?: string;
}

const COMMON_INPUT_CLASSES = "w-full border border-border bg-secondary text-sm px-3 py-1.5 transition-all duration-100 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 file:border-0 file:bg-transparent file:font-medium file:text-foreground";

const Input = React.forwardRef<HTMLInputElement, InputProps>(({
	className = "", 
	onFocus, 
	label,
	name,
	dontSelectNumbersOnFocus = false,
	...rest
}, ref) => {
		const [selectedFile, setSelectedFile] = React.useState<string>("");
		const uniqueName = React.useId(); // used to link label to input if no name provided
		
		// special file input
		if (rest.type === "file") {
			const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
				const files = e.target.files;
				if (files && files.length > 0) {
					setSelectedFile(files[0].name);
				} else {
					setSelectedFile("");
				}
				// Call the original onChange if provided
				rest.onChange?.(e);
			};

			const handleClick = () => {
				if (ref && typeof ref !== 'function') {
					ref.current?.click();
				}
			};

			return (
				<>
					<input
						ref={ref}
						type="file"
						{...rest}
						onChange={handleFileChange}
						style={{ display: "none" }}
					/>
					<div
						onFocus={onFocus}
						onClick={handleClick}
						className={cn(
							COMMON_INPUT_CLASSES,
							"cursor-pointer flex items-center gap-2",
							"disabled:cursor-not-allowed disabled:opacity-50 hover:bg-secondary/80",
							className
						)}
					>
						<FolderIcon />
						<span className="text-foreground truncate">
							{selectedFile || "No file selected"}
						</span>
					</div>
				</>
			);
		}

		// all other (non-file) types
		const inputEle = (
			<input
			onFocus={e => {
				if (rest.type === 'number' && !dontSelectNumbersOnFocus) {
					// full-select by default since number input is annoying lol
					e.currentTarget.select();
				}
				onFocus?.(e);
			}}
			className={cn(COMMON_INPUT_CLASSES, className)}
			name={name || uniqueName}
			ref={ref}
			{...rest} />
		);

		if (label) {
      return (
        <div>
          <InputLabel htmlFor={name || uniqueName}>
            <p className='text-sm text-secondary-foreground mb-1'>{label}</p>
          </InputLabel>
          {inputEle}
        </div>
      )
    } else {
      return inputEle;
    }
	}
)
Input.displayName = "Input"

export { Input }
