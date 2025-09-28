require "test_helper"

class JumbleSolverControllerTest < ActionDispatch::IntegrationTest
  test "should get solve" do
    get jumble_solver_solve_url
    assert_response :success
  end
end
