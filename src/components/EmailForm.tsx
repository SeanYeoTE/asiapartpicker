
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from 'react-router-dom';

const EmailForm = () => {
  const [buildRequirements, setBuildRequirements] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!buildRequirements.trim()) {
      toast({
        title: "Please describe your PC build needs",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Navigate to the chat interface with the build requirements
    setTimeout(() => {
      navigate('/chat', { state: { initialPrompt: buildRequirements } });
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <div className="w-full max-w-md mx-auto mt-8 opacity-0 animate-fade-in delay-300">
      <h2 className="text-xl md:text-2xl font-semibold mb-4 text-center text-white">Start Building Today</h2>
      
      <form onSubmit={handleSubmit} className="flex flex-col space-y-2">
        <textarea
          value={buildRequirements}
          onChange={(e) => setBuildRequirements(e.target.value)}
          placeholder="Describe your PC build needs (e.g., '₱50,000 budget for gaming, prefer AMD')"
          className="px-4 py-3 rounded-md bg-arcade-gray/50 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-arcade-purple transition-all resize-none min-h-[80px]"
          disabled={isSubmitting}
        />
        
        <button 
          type="submit" 
          className="flex items-center justify-center py-3 px-4 bg-arcade-purple hover:bg-opacity-90 text-white rounded-md transition-all duration-300 disabled:opacity-70"
          disabled={isSubmitting}
        >
          <span>Get My PC Build</span>
          <ArrowRight className="ml-2 h-4 w-4" />
        </button>
      </form>
    </div>
  );
};

export default EmailForm;
