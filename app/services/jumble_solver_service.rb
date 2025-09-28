class JumbleSolverService
  def initialize
    @words = load_words
  end

  def solve(jumbled_word)
    return [] if jumbled_word.blank?
    
    # Normalize the input
    normalized_input = jumbled_word.downcase.strip
    
    # Generate all possible anagrams
    possible_words = generate_anagrams(normalized_input)
    
    # Filter to only include valid English words
    valid_words = possible_words.select { |word| @words.include?(word) }
    
    # Remove duplicates and sort
    valid_words.uniq.sort
  end

  private

  def load_words
    words_file = Rails.root.join('lib', 'words.txt')
    File.readlines(words_file).map(&:strip).map(&:downcase).to_set
  rescue Errno::ENOENT
    # Fallback to a small set of common words if file not found
    %w[
      cat dog car house tree water earth fire wind love time life
      work play read write think speak listen watch walk run jump
      eat drink sleep wake happy sad good bad big small hot cold
      red blue green yellow black white fast slow high low
    ].to_set
  end

  def generate_anagrams(word)
    return [word] if word.length <= 1
    
    # Generate all permutations of the word
    word.chars.permutation.map(&:join)
  end
end
