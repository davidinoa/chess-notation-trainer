import { createFileRoute } from "@tanstack/react-router";
import { Settings } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/board")({
	component: RouteComponent,
});

function RouteComponent() {
	return <ChessVisionTrainer />;
}

export default function ChessVisionTrainer() {
	const [trainingMode, setTrainingMode] = useState("coordinates");
	const [color, setColor] = useState("white");
	const [coordinates, setCoordinates] = useState("");
	const [isSettingsOpen, setIsSettingsOpen] = useState(false);
	const [showCoordinates, setShowCoordinates] = useState(true);

	const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
	const ranks = [8, 7, 6, 5, 4, 3, 2, 1];

	return (
		<div className="min-h-screen bg-[#3a3a3a] flex items-center justify-center p-4 md:p-8">
			<div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-center lg:items-start w-full max-w-7xl">
				{/* Chess Board */}
				<div className="relative shrink-0">
					<div className="absolute -top-2 -right-2 z-10">
						<button
							type="button"
							onClick={() => setIsSettingsOpen(true)}
							className="w-8 h-8 rounded bg-[#4a4a4a] flex items-center justify-center hover:bg-[#5a5a5a] transition-colors"
						>
							<Settings className="w-4 h-4 text-gray-300" />
						</button>
					</div>

					<div className="bg-[#2a2a2a] p-2 sm:p-4 rounded-lg shadow-2xl">
						<div className="grid grid-cols-8 gap-0 border-2 border-[#1a1a1a]">
							{ranks.map((rank, rankIndex) =>
								files.map((file, fileIndex) => {
									const isLight = (rankIndex + fileIndex) % 2 === 0;
									const isFirstFile = fileIndex === 0;
									const isLastRank = rankIndex === ranks.length - 1;

									return (
										<div
											key={`${file}${rank}`}
											className={`relative w-10 h-10 sm:w-16 sm:h-16 lg:w-20 lg:h-20 ${isLight ? "bg-[#e8e4d8]" : "bg-[#2d6f4f]"}`}
										>
											{isFirstFile && showCoordinates && (
												<span
													className={`absolute left-0.5 sm:left-1 top-0.5 sm:top-1 text-xs sm:text-sm font-bold ${
														isLight ? "text-[#2d6f4f]" : "text-[#e8e4d8]"
													}`}
												>
													{rank}
												</span>
											)}

											{isLastRank && showCoordinates && (
												<span
													className={`absolute right-0.5 sm:right-1 bottom-0.5 sm:bottom-1 text-xs sm:text-sm font-bold ${
														isLight ? "text-[#2d6f4f]" : "text-[#e8e4d8]"
													}`}
												>
													{file}
												</span>
											)}
										</div>
									);
								}),
							)}
						</div>
					</div>
				</div>

				{/* Right Panel */}
				<div className="w-full lg:w-80 space-y-4 lg:space-y-6">
					{/* Vision Logo Section */}
					<div className="text-center space-y-3 lg:space-y-4">
						<h1 className="text-3xl lg:text-4xl font-bold text-white">
							Vision
						</h1>
						<div className="flex justify-center">
							<div className="w-20 h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-[#7cb342] to-[#558b2f] rounded-2xl flex items-center justify-center shadow-lg relative">
								<div className="absolute inset-0 bg-white/20 rounded-2xl backdrop-blur-sm"></div>
								<div className="relative">
									<div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full border-4 border-white flex items-center justify-center">
										<div className="w-6 h-6 lg:w-8 lg:h-8 bg-[#7cb342] rounded-full"></div>
									</div>
									<div className="absolute top-0 right-0 w-6 h-6 lg:w-8 lg:h-8 bg-white rounded-full"></div>
								</div>
							</div>
						</div>
					</div>

					{/* Personal Best Section */}
					{/* <div className="text-center space-y-2">
						<div className="w-full h-28 lg:h-32 rounded-lg overflow-hidden">
							<img
								src="/underwater-nebula-space.jpg"
								alt="Personal best background"
								className="w-full h-full object-cover"
							/>
						</div>
						<p className="text-xs text-gray-400 uppercase tracking-wider">
							Personal Best
						</p>
						<p className="text-4xl lg:text-5xl font-bold text-white">11</p>
					</div> */}

					{/* Control Panel */}
					<div className="bg-[#2a2a2a] rounded-lg p-4 lg:p-6 space-y-4">
						<div className="space-y-2">
							<label htmlFor="training-mode" className="text-sm text-gray-300">
								Training Mode
							</label>
							<Select value={trainingMode} onValueChange={setTrainingMode}>
								<SelectTrigger
									id={useId()}
									className="bg-[#1a5a9a] border-none text-white"
								>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="coordinates">Coordinates</SelectItem>
									<SelectItem value="moves">Moves</SelectItem>
									<SelectItem value="coordinates-moves">
										Coordinates & Moves
									</SelectItem>
								</SelectContent>
							</Select>
						</div>

						<div className="space-y-2">
							<label htmlFor="color" className="text-sm text-gray-300">
								Color
							</label>
							<Select value={color} onValueChange={setColor}>
								<SelectTrigger className="bg-[#3a3a3a] border-gray-600 text-white">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="white">White</SelectItem>
									<SelectItem value="black">Black</SelectItem>
								</SelectContent>
							</Select>
						</div>

						<div className="space-y-2">
							<Input
								value={coordinates}
								onChange={(e) => setCoordinates(e.target.value)}
								placeholder="Coordinates"
								className="bg-[#3a3a3a] border-gray-600 text-white placeholder:text-gray-500"
							/>
						</div>

						<Button className="w-full bg-[#7cb342] hover:bg-[#689f38] text-white font-bold text-lg h-12 rounded-lg">
							Start
						</Button>
					</div>
				</div>
			</div>

			{/* Settings Modal */}
			<Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
				<DialogContent className="bg-[#2a2a2a] border-gray-700 text-white">
					<DialogHeader>
						<DialogTitle className="text-xl font-bold">Settings</DialogTitle>
					</DialogHeader>
					<div className="space-y-4 py-4">
						<div className="flex items-center space-x-2">
							<Checkbox
								id={useId()}
								checked={showCoordinates}
								onCheckedChange={(checked) =>
									setShowCoordinates(checked as boolean)
								}
								className="border-gray-600 data-[state=checked]:bg-[#7cb342] data-[state=checked]:border-[#7cb342]"
							/>
							<Label
								htmlFor="show-coordinates"
								className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
							>
								Show coordinates
							</Label>
						</div>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
