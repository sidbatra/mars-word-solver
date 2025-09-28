class Api::V1::JumbleSolverController < ActionController::API
  def solve
    jumbled_word = params[:word]
    
    if jumbled_word.blank?
      render json: { error: 'Word parameter is required' }, status: :bad_request
      return
    end

    solver = JumbleSolverService.new
    solutions = solver.solve(jumbled_word)
    
    render json: {
      jumbled_word: jumbled_word,
      solutions: solutions,
      count: solutions.length
    }
  end
end
